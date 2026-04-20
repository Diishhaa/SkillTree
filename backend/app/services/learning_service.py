from sqlalchemy.orm import Session
from ..models.database import Topic, UserProgress, User
from ..engine.bkt import update_knowledge, get_mastery_status

def get_skill_tree(db: Session, user_id: int):
    topics = db.query(Topic).all()
    progress = db.query(UserProgress).filter(UserProgress.user_id == user_id).all()
    progress_map = {p.topic_id: p for p in progress}
    
    tree = []
    for topic in topics:
        p = progress_map.get(topic.id)
        mastery = p.p_l if p else 0.3
        is_mastered = p.is_mastered if p else False
        
        # Check if unlocked
        unlocked = True
        for prereq in topic.prereqs:
            prereq_progress = progress_map.get(prereq.id)
            if not prereq_progress or not prereq_progress.is_mastered:
                unlocked = False
                break
        
        tree.append({
            "id": topic.id,
            "name": topic.name,
            "description": topic.description,
            "mastery": mastery,
            "is_mastered": is_mastered,
            "unlocked": unlocked,
            "prereqs": [pr.id for pr in topic.prereqs]
        })
    return tree

def submit_answer(db: Session, user_id: int, topic_id: int, correct: bool):
    # Update BKT progress
    progress = db.query(UserProgress).filter(
        UserProgress.user_id == user_id, 
        UserProgress.topic_id == topic_id
    ).first()
    
    if not progress:
        progress = UserProgress(user_id=user_id, topic_id=topic_id, p_l=0.3)
        db.add(progress)
        db.commit()
        db.refresh(progress)
    
    new_p_l = update_knowledge(progress.p_l, correct)
    progress.p_l = new_p_l
    
    if not progress.is_mastered and get_mastery_status(new_p_l):
        progress.is_mastered = True
        # Award XP
        user = db.query(User).filter(User.id == user_id).first()
        user.xp += 100
        if user.xp >= user.level * 500:
            user.level += 1
            user.xp = 0
            
    db.commit()
    return {
        "new_mastery": progress.p_l,
        "is_mastered": progress.is_mastered,
        "xp_gained": 10 if correct else 0
    }
