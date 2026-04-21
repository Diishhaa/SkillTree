from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ..models.database import get_db
from ..models.progress import UserTopicProgress
from ..models.user import User
from ..services.auth_service import get_current_user


router = APIRouter(prefix="/progress", tags=["progress"])


@router.get("/{user_id}")
def get_progress(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict:
    if current_user.id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot access another user's progress")

    progress_records = (
        db.query(UserTopicProgress)
        .filter(UserTopicProgress.user_id == user_id)
        .order_by(UserTopicProgress.topic_id)
        .all()
    )

    return {
        "xp": current_user.xp,
        "level": current_user.level,
        "topics": [
            {
                "topic_id": record.topic_id,
                "title": record.topic.title,
                "mastery": round(record.mastery, 4),
                "completed": record.completed,
            }
            for record in progress_records
        ],
    }
