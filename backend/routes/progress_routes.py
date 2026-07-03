from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas
from ..database import get_db
from ..utils.deps import get_current_user

router = APIRouter(tags=["progress"])

@router.get("/api/progress", response_model=schemas.APIResponse[List[schemas.ProgressResponse]])
def get_user_progress(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    progress = db.query(models.Progress).filter(models.Progress.user_id == current_user.id).all()
    return {"success": True, "message": "Progress fetched successfully", "data": progress}

@router.post("/api/progress/complete-lesson", response_model=schemas.APIResponse[schemas.ProgressResponse])
def complete_lesson(
    progress_update: schemas.ProgressUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    progress = db.query(models.Progress).filter(
        models.Progress.user_id == current_user.id,
        models.Progress.lesson_id == progress_update.lesson_id
    ).first()

    if progress:
        progress.is_completed = True
        progress.progress_percentage = progress_update.progress_percentage
    else:
        progress = models.Progress(
            user_id=current_user.id,
            course_id=progress_update.course_id,
            lesson_id=progress_update.lesson_id,
            is_completed=True,
            progress_percentage=progress_update.progress_percentage
        )
        db.add(progress)

    db.commit()
    db.refresh(progress)

    return {"success": True, "message": "Lesson marked as completed", "data": progress}

@router.get("/api/progress/course/{course_id}", response_model=schemas.APIResponse[List[schemas.ProgressResponse]])
def get_course_progress(
    course_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    progress = db.query(models.Progress).filter(
        models.Progress.user_id == current_user.id,
        models.Progress.course_id == course_id
    ).all()
    return {"success": True, "message": "Course progress fetched successfully", "data": progress}

@router.get("/api/certificates", tags=["certificates"])
def get_certificates(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    certificates = db.query(models.Certificate).filter(models.Certificate.user_id == current_user.id).all()
    # Not creating a Pydantic schema for certificates just for this endpoint to save time, returning dicts
    cert_data = [{"id": c.id, "course_id": c.course_id, "certificate_url": c.certificate_url, "issued_at": c.issued_at.isoformat()} for c in certificates]
    return {"success": True, "message": "Certificates fetched successfully", "data": cert_data}
