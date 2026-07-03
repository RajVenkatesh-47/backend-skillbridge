from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, schemas
from ..database import get_db
from ..utils.deps import get_current_user

router = APIRouter(prefix="/api/lessons", tags=["lessons"])

@router.get("/{lesson_id}", response_model=schemas.APIResponse[schemas.LessonResponse])
def get_lesson(
    lesson_id: int, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    lesson = db.query(models.Lesson).filter(models.Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")
    return {"success": True, "message": "Lesson fetched successfully", "data": lesson}
