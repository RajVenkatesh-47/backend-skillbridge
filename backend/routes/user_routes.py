from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, schemas
from ..database import get_db
from ..utils.deps import get_current_user

router = APIRouter(prefix="/api/users", tags=["users"])

@router.get("/profile", response_model=schemas.APIResponse[schemas.UserResponse])
def get_profile(current_user: models.User = Depends(get_current_user)):
    return {"success": True, "message": "Profile fetched successfully", "data": current_user}

@router.put("/profile", response_model=schemas.APIResponse[schemas.UserResponse])
def update_profile(
    user_update: schemas.UserUpdate, 
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user_update.name is not None:
        current_user.name = user_update.name
    if user_update.preferred_language is not None:
        current_user.preferred_language = user_update.preferred_language
        
    db.commit()
    db.refresh(current_user)
    
    return {"success": True, "message": "Profile updated successfully", "data": current_user}
