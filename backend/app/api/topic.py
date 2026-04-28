import json
import random

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ..models.database import get_db
from ..models.progress import UserTopicProgress
from ..models.topic import Topic
from ..models.user import User
from ..schemas.topic import MasteryResponse, QuestionOut, QuizSubmission, TopicOut, VideoOut
from ..services.auth_service import get_current_user
from ..services.bkt_service import is_mastered, update_mastery_sequence


router = APIRouter(prefix="/topics", tags=["topics"])


def _ordered_questions(topic: Topic):
    questions = list(topic.questions)
    rng = random.Random(topic.id)
    rng.shuffle(questions)
    return questions


def _unlock_dependent_topics(db: Session, user_id: int, completed_topic_id: int) -> list[int]:
    all_topics = db.query(Topic).order_by(Topic.id).all()
    progress_map = {
        record.topic_id: record
        for record in db.query(UserTopicProgress).filter(UserTopicProgress.user_id == user_id).all()
    }
    newly_unlocked: list[int] = []

    for topic in all_topics:
        prerequisites = json.loads(topic.prerequisite_ids)
        if completed_topic_id not in prerequisites:
            continue

        progress = progress_map.get(topic.id)
        if not progress or progress.unlocked:
            continue

        if all(progress_map.get(prereq_id) and progress_map[prereq_id].completed for prereq_id in prerequisites):
            progress.unlocked = True
            newly_unlocked.append(topic.id)

    return newly_unlocked


@router.get("/{topic_id}", response_model=TopicOut)
def get_topic(
    topic_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> TopicOut:
    topic = db.query(Topic).filter(Topic.id == topic_id).first()
    if topic is None:
        raise HTTPException(status_code=404, detail="Topic not found")

    progress = (
        db.query(UserTopicProgress)
        .filter(UserTopicProgress.user_id == current_user.id, UserTopicProgress.topic_id == topic_id)
        .first()
    )
    if progress is None:
        raise HTTPException(status_code=400, detail="Complete onboarding first")

    questions = [
        QuestionOut(id=question.id, question_text=question.question_text, options=json.loads(question.options))
        for question in _ordered_questions(topic)
    ]
    videos = [
        VideoOut(
            id=video.id,
            title=video.title,
            description=video.description,
            provider=video.provider,
            external_id=video.external_id,
            embed_url=video.embed_url,
            thumbnail_url=video.thumbnail_url,
            duration_seconds=video.duration_seconds,
            order_index=video.order_index,
        )
        for video in topic.videos
    ]

    return TopicOut(
        id=topic.id,
        title=topic.title,
        description=topic.description,
        youtube_url=videos[0].embed_url if videos else topic.youtube_url,
        videos=videos,
        mastery=round(progress.mastery, 4),
        questions=questions,
    )


@router.post("/{topic_id}/submit-quiz", response_model=MasteryResponse)
def submit_quiz(
    topic_id: int,
    payload: QuizSubmission,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> MasteryResponse:
    topic = db.query(Topic).filter(Topic.id == topic_id).first()
    if topic is None:
        raise HTTPException(status_code=404, detail="Topic not found")

    progress = (
        db.query(UserTopicProgress)
        .filter(UserTopicProgress.user_id == current_user.id, UserTopicProgress.topic_id == topic_id)
        .first()
    )
    if progress is None:
        raise HTTPException(status_code=400, detail="Complete onboarding first")
    if not progress.unlocked:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Topic is locked")

    ordered_questions = _ordered_questions(topic)
    if len(payload.answers) != len(ordered_questions):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Expected {len(ordered_questions)} answers",
        )

    correctness_sequence = [
        selected_index == question.correct_index
        for selected_index, question in zip(payload.answers, ordered_questions, strict=True)
    ]

    updated_mastery = update_mastery_sequence(
        progress.p_l,
        correctness_sequence,
        p_t=progress.p_t,
        p_g=progress.p_g,
        p_s=progress.p_s,
    )

    progress.attempts += 1
    progress.p_l = updated_mastery
    progress.mastery = updated_mastery

    previous_level = current_user.level
    xp_gained = 0
    newly_unlocked_topics: list[int] = []
    if is_mastered(updated_mastery) and not progress.completed:
        progress.completed = True
        xp_gained = topic.xp_reward
        current_user.xp += xp_gained
        current_user.level = (current_user.xp // 200) + 1
        newly_unlocked_topics = _unlock_dependent_topics(db, current_user.id, topic.id)

    db.commit()

    return MasteryResponse(
        mastery=round(updated_mastery, 4),
        xp_gained=xp_gained,
        leveled_up=current_user.level > previous_level,
        newly_unlocked_topics=newly_unlocked_topics,
    )
