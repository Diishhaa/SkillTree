from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ...models.db_config import get_db
from ...services.learning_service import get_skill_tree, submit_answer
from ...services.viz_service import generate_mastery_graph
from ...models.database import User, Topic, Question, UserProgress
from pydantic import BaseModel
from typing import List

router = APIRouter()

class AnswerSubmission(BaseModel):
    user_id: int
    topic_id: int
    correct: bool

@router.get("/tree/{user_id}")
def read_tree(user_id: int, db: Session = Depends(get_db)):
    return get_skill_tree(db, user_id)

@router.post("/quiz/submit")
def post_answer(submission: AnswerSubmission, db: Session = Depends(get_db)):
    return submit_answer(db, submission.user_id, submission.topic_id, submission.correct)

@router.get("/user/{user_id}")
def get_user_profile(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {
        "username": user.username,
        "xp": user.xp,
        "level": user.level
    }

@router.get("/questions/{topic_id}")
def get_questions(topic_id: int, db: Session = Depends(get_db)):
    questions = db.query(Question).filter(Question.topic_id == topic_id).all()
    return questions

@router.get("/viz/mastery/{user_id}/{topic_id}")
def get_viz(user_id: int, topic_id: int, db: Session = Depends(get_db)):
    # In a real app, you'd store history. Here we simulate for the base.
    # We'll just return a placeholder trend for the demo.
    progress = db.query(UserProgress).filter(
        UserProgress.user_id == user_id, 
        UserProgress.topic_id == topic_id
    ).first()
    
    current_p_l = progress.p_l if progress else 0.3
    # Dummy trend for viz demonstration
    trend = [0.3, 0.35, 0.32, 0.45, current_p_l]
    img_b64 = generate_mastery_graph(trend)
    return {"image": img_b64}
