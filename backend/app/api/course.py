from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..models.database import get_db
from ..models.user import User
from ..schemas.course import CourseDetailOut, CourseOut, SkillTreeNode
from ..services.auth_service import get_current_user
from ..services.course_service import get_course_detail_for_user, get_course_skill_tree, get_courses_for_user


router = APIRouter(prefix="/courses", tags=["courses"])


@router.get("", response_model=list[CourseOut])
def list_courses(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[dict]:
    return get_courses_for_user(db, current_user.id)


@router.get("/{course_id}", response_model=CourseDetailOut)
def get_course(
    course_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict:
    course = get_course_detail_for_user(db, current_user.id, course_id)
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return course


@router.get("/{course_id}/skill-tree", response_model=list[SkillTreeNode])
def get_skill_tree(
    course_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[dict]:
    course = get_course_detail_for_user(db, current_user.id, course_id)
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return get_course_skill_tree(db, current_user.id, course_id)
