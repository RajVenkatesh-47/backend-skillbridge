from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import timedelta
from .. import models, schemas, auth
from ..database import get_db
from ..utils.deps import get_current_user

router = APIRouter(prefix="/api/auth", tags=["auth"])

@router.post("/register", response_model=schemas.APIResponse[schemas.UserResponse])
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    email_lower = user.email.lower()
    print(f"Register attempt for email: '{email_lower}'")
    db_user = db.query(models.User).filter(models.User.email == email_lower).first()
    if db_user:
        print("Email already registered.")
        raise HTTPException(status_code=400, detail="Email already registered")
    
    print("Hashing password...")
    hashed_password = auth.get_password_hash(user.password)
    print(f"Password hashed successfully. Length: {len(hashed_password)}")
    db_user = models.User(
        name=user.name, 
        email=email_lower, 
        password_hash=hashed_password,
        preferred_language=user.preferred_language
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    return {"success": True, "message": "Registration successful", "data": db_user}

@router.post("/login", response_model=schemas.APIResponse[schemas.Token])
def login(login_data: schemas.Login, db: Session = Depends(get_db)):
    email_lower = login_data.email.lower()
    print(f"Login attempt for email: '{email_lower}'")
    user = db.query(models.User).filter(models.User.email == email_lower).first()
    
    if not user:
        print("User not found in database.")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
        
    print(f"User found: {user.id}, verifying password...")
    is_valid = auth.verify_password(login_data.password, user.password_hash)
    print(f"Password verification result: {is_valid}")
    
    if not is_valid:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    print("Login successful, generating token...")
    
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return {
        "success": True, 
        "message": "Login successful", 
        "data": {"access_token": access_token, "token_type": "bearer"}
    }

@router.get("/me", response_model=schemas.APIResponse[schemas.UserResponse])
def get_me(current_user: models.User = Depends(get_current_user)):
    return {"success": True, "message": "User fetched successfully", "data": current_user}
