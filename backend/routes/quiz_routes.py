from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas
from ..database import get_db
from ..utils.deps import get_current_user

router = APIRouter(tags=["quiz"])

@router.get("/api/lessons/{lesson_id}/quiz", response_model=schemas.APIResponse[List[schemas.QuizResponse]])
def get_lesson_quiz(
    lesson_id: int, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    quizzes = db.query(models.Quiz).filter(models.Quiz.lesson_id == lesson_id).all()
    return {"success": True, "message": "Quizzes fetched successfully", "data": quizzes}

@router.post("/api/quiz/submit", response_model=schemas.APIResponse[schemas.ProgressResponse])
def submit_quiz(
    progress_update: schemas.ProgressUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    progress = db.query(models.Progress).filter(
        models.Progress.user_id == current_user.id,
        models.Progress.lesson_id == progress_update.lesson_id
    ).first()

    if progress:
        progress.quiz_score = progress_update.quiz_score
        progress.is_completed = True
        progress.progress_percentage = progress_update.progress_percentage
    else:
        progress = models.Progress(
            user_id=current_user.id,
            course_id=progress_update.course_id,
            lesson_id=progress_update.lesson_id,
            is_completed=True,
            quiz_score=progress_update.quiz_score,
            progress_percentage=progress_update.progress_percentage
        )
        db.add(progress)

    db.commit()
    db.refresh(progress)

    return {"success": True, "message": "Quiz submitted successfully", "data": progress}
