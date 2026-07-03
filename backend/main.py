from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base
from .routes import auth_routes, user_routes, course_routes, lesson_routes, quiz_routes, progress_routes

Base.metadata.create_all(bind=engine)

app = FastAPI(title="SkillBridge AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], # Vite default ports
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router)
app.include_router(user_routes.router)
app.include_router(course_routes.router)
app.include_router(lesson_routes.router)
app.include_router(quiz_routes.router)
app.include_router(progress_routes.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to SkillBridge AI API"}
