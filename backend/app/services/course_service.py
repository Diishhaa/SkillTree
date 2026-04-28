import json

from sqlalchemy.orm import Session, joinedload

from ..models.course import Course, Module
from ..models.progress import UserTopicProgress
from ..models.topic import Topic


def _topic_progress_lookup(db: Session, user_id: int) -> dict[int, UserTopicProgress]:
    records = db.query(UserTopicProgress).filter(UserTopicProgress.user_id == user_id).all()
    return {record.topic_id: record for record in records}


def get_courses_for_user(db: Session, user_id: int) -> list[dict]:
    progress_lookup = _topic_progress_lookup(db, user_id)
    courses = (
        db.query(Course)
        .options(joinedload(Course.modules).joinedload(Module.topics).joinedload(Topic.videos))
        .order_by(Course.id)
        .all()
    )

    payload = []
    for course in courses:
        modules_payload = []
        for module in course.modules:
            topics_payload = []
            for topic in module.topics:
                progress = progress_lookup.get(topic.id)
                topics_payload.append(
                    {
                        "id": topic.id,
                        "title": topic.title,
                        "youtube_url": topic.videos[0].embed_url if topic.videos else topic.youtube_url,
                        "video_count": len(topic.videos),
                        "mastery": round(progress.mastery if progress else 0.0, 4),
                        "unlocked": progress.unlocked if progress else False,
                    }
                )

            modules_payload.append(
                {
                    "id": module.id,
                    "title": module.title,
                    "order_index": module.order_index,
                    "topics": topics_payload,
                }
            )

        payload.append(
            {
                "id": course.id,
                "title": course.title,
                "description": course.description,
                "thumbnail_url": course.thumbnail_url,
                "modules": modules_payload,
            }
        )
    return payload


def get_course_detail_for_user(db: Session, user_id: int, course_id: int) -> dict | None:
    courses = get_courses_for_user(db, user_id)
    return next((course for course in courses if course["id"] == course_id), None)


def get_course_skill_tree(db: Session, user_id: int, course_id: int) -> list[dict]:
    progress_lookup = _topic_progress_lookup(db, user_id)
    topics = (
        db.query(Topic)
        .join(Topic.module)
        .filter(Module.course_id == course_id)
        .order_by(Topic.id)
        .all()
    )

    return [
        {
            "topic_id": topic.id,
            "title": topic.title,
            "mastery": round(progress_lookup.get(topic.id).mastery if topic.id in progress_lookup else 0.0, 4),
            "unlocked": progress_lookup.get(topic.id).unlocked if topic.id in progress_lookup else False,
            "completed": progress_lookup.get(topic.id).completed if topic.id in progress_lookup else False,
            "prerequisites": json.loads(topic.prerequisite_ids),
        }
        for topic in topics
    ]


# TODO: Add leaderboard query here
