from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# Users
class UserBase(BaseModel):
    name: str
    email: EmailStr
    preferred_language: str = "en"

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    learning_streak: int
    created_at: datetime

    class Config:
        from_attributes = True

class UserUpdate(BaseModel):
    name: Optional[str] = None
    preferred_language: Optional[str] = None

# Auth
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class Login(BaseModel):
    email: str
    password: str

# Quizzes
class QuizBase(BaseModel):
    question: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str

class QuizResponse(QuizBase):
    id: int
    lesson_id: int
    correct_answer: int
    
    class Config:
        from_attributes = True

# Lessons
class LessonBase(BaseModel):
    title: str
    content: str
    code_example: Optional[str] = None
    real_world_example: Optional[str] = None
    summary: Optional[str] = None
    order_number: int

class LessonResponse(LessonBase):
    id: int
    course_id: int

    class Config:
        from_attributes = True

# Courses
class CourseBase(BaseModel):
    title: str
    description: str
    category: str
    difficulty: str
    duration: str
    total_lessons: int
    thumbnail: str

class CourseResponse(CourseBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class CourseDetailResponse(CourseResponse):
    lessons: List[LessonResponse] = []

# Progress
class ProgressUpdate(BaseModel):
    course_id: int
    lesson_id: int
    quiz_score: Optional[int] = None
    progress_percentage: int

class ProgressResponse(BaseModel):
    id: int
    course_id: int
    lesson_id: int
    is_completed: bool
    quiz_score: Optional[int]
    progress_percentage: int
    
    class Config:
        from_attributes = True

# Standard Response Wrapper
from typing import TypeVar, Generic
T = TypeVar('T')

class APIResponse(BaseModel, Generic[T]):
    success: bool
    message: str
    data: Optional[T] = None
