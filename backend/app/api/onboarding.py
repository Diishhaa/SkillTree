import json

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ..models.database import get_db
from ..models.progress import UserTopicProgress
from ..models.topic import Topic
from ..models.user import User
from ..schemas.onboarding import OnboardingRequest, OnboardingResponse
from ..services.auth_service import get_current_user
from ..services.bkt_service import get_initial_mastery


router = APIRouter(prefix="/onboarding", tags=["onboarding"])

VALID_SKILL_LEVELS = {"beginner", "intermediate", "advanced"}
VALID_GOALS = {"job", "projects", "learning"}
VALID_LEARNING_STYLES = {"visual", "reading", "practice"}


@router.post("", response_model=OnboardingResponse)
def complete_onboarding(
    payload: OnboardingRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> OnboardingResponse:
    if payload.skill_level not in VALID_SKILL_LEVELS:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid skill_level")
    if payload.goal not in VALID_GOALS:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid goal")
    if payload.learning_style not in VALID_LEARNING_STYLES:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid learning_style")

    current_user.skill_level = payload.skill_level
    current_user.goal = payload.goal
    current_user.daily_minutes = payload.daily_minutes
    current_user.learning_style = payload.learning_style
    current_user.onboarding_done = True

    initial_mastery = get_initial_mastery(payload.skill_level)
    topics = db.query(Topic).order_by(Topic.id).all()
    existing_progress = {
        progress.topic_id: progress
        for progress in db.query(UserTopicProgress).filter(UserTopicProgress.user_id == current_user.id).all()
    }

    for topic in topics:
        unlocked = json.loads(topic.prerequisite_ids) == []
        progress = existing_progress.get(topic.id)
        if progress is None:
            progress = UserTopicProgress(
                user_id=current_user.id,
                topic_id=topic.id,
                mastery=initial_mastery,
                attempts=0,
                unlocked=unlocked,
                completed=False,
                p_l=initial_mastery,
                p_t=0.3,
                p_g=0.25,
                p_s=0.1,
            )
            db.add(progress)
        elif progress.attempts == 0 and not progress.completed:
            progress.mastery = initial_mastery
            progress.p_l = initial_mastery
            progress.unlocked = unlocked

    db.commit()
    return OnboardingResponse(message="onboarding complete")
