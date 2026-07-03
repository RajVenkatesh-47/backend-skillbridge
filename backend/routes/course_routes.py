from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas
from ..database import get_db

router = APIRouter(prefix="/api/courses", tags=["courses"])

@router.get("", response_model=schemas.APIResponse[List[schemas.CourseResponse]])
def get_courses(db: Session = Depends(get_db)):
    courses = db.query(models.Course).all()
    return {"success": True, "message": "Courses fetched successfully", "data": courses}

@router.get("/{course_id}", response_model=schemas.APIResponse[schemas.CourseDetailResponse])
def get_course(course_id: int, db: Session = Depends(get_db)):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return {"success": True, "message": "Course fetched successfully", "data": course}

@router.get("/category/{category}", response_model=schemas.APIResponse[List[schemas.CourseResponse]])
def get_courses_by_category(category: str, db: Session = Depends(get_db)):
    courses = db.query(models.Course).filter(models.Course.category == category).all()
    return {"success": True, "message": "Courses fetched successfully", "data": courses}

@router.get("/{course_id}/lessons", response_model=schemas.APIResponse[List[schemas.LessonResponse]])
def get_course_lessons(course_id: int, db: Session = Depends(get_db)):
    lessons = db.query(models.Lesson).filter(models.Lesson.course_id == course_id).order_by(models.Lesson.order_number).all()
    return {"success": True, "message": "Lessons fetched successfully", "data": lessons}
