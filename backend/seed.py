from .database import engine, SessionLocal
from .models import Base, Course, Lesson, Quiz

def seed_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Check if courses already exist
    if db.query(Course).first():
        db.close()
        return

    courses_data = [
        {
            "title": "SQL Basics for Beginners",
            "category": "sql",
            "difficulty": "Beginner",
            "duration": "4 hours",
            "total_lessons": 3,
            "thumbnail": "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "description": "Learn the fundamentals of SQL. Master queries, joins, and database management from scratch."
        },
        {
            "title": "Python for Data Analytics",
            "category": "python",
            "difficulty": "Intermediate",
            "duration": "8 hours",
            "total_lessons": 3,
            "thumbnail": "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",
            "description": "Dive into Data Analytics with Python. Learn to manipulate, analyze, and visualize data effectively."
        },
        {
            "title": "Excel Dashboard Basics",
            "category": "excel",
            "difficulty": "Beginner",
            "duration": "3 hours",
            "total_lessons": 3,
            "thumbnail": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "description": "Create stunning and interactive dashboards in Microsoft Excel to track business metrics."
        },
        {
            "title": "Power BI Beginner Course",
            "category": "powerbi",
            "difficulty": "Beginner",
            "duration": "5 hours",
            "total_lessons": 3,
            "thumbnail": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "description": "Transform raw data into meaningful insights using Microsoft Power BI."
        },
        {
            "title": "Pandas for Data Analysis",
            "category": "pandas",
            "difficulty": "Intermediate",
            "duration": "6 hours",
            "total_lessons": 3,
            "thumbnail": "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "description": "Master the Pandas library in Python for high-performance data manipulation and analysis."
        },
        {
            "title": "Aptitude for Placements",
            "category": "aptitude",
            "difficulty": "Beginner",
            "duration": "10 hours",
            "total_lessons": 3,
            "thumbnail": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "description": "Crack quantitative aptitude rounds for top tech and product companies."
        },
        {
            "title": "Interview Preparation Guide",
            "category": "interview",
            "difficulty": "All Levels",
            "duration": "5 hours",
            "total_lessons": 3,
            "thumbnail": "https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "description": "A complete guide to passing HR and Technical interviews with confidence."
        }
    ]

    for c_data in courses_data:
        course = Course(**c_data)
        db.add(course)
        db.commit()
        db.refresh(course)

        # Add 3 lessons for each course
        for i in range(1, 4):
            lesson = Lesson(
                course_id=course.id,
                title=f"Module {i} for {course.title}",
                content=f"This is the comprehensive explanation for Module {i}. Here you will learn the basics and advanced concepts related to this topic. Make sure to practice along.",
                code_example="print('Hello World!')" if course.category in ['python', 'pandas'] else "SELECT * FROM table;" if course.category == 'sql' else None,
                real_world_example=f"In the real world, this concept from Module {i} is used by top companies to solve their daily business challenges and optimize performance.",
                summary=f"Key Takeaways:\n- Concept 1 is important.\n- Concept 2 is used for optimization.\n- Practice makes perfect.",
                order_number=i
            )
            db.add(lesson)
            db.commit()
            db.refresh(lesson)

            # Add a quiz for each lesson
            quiz = Quiz(
                lesson_id=lesson.id,
                question=f"What is the main purpose of concepts learned in {lesson.title}?",
                option_a="To slow down the application.",
                option_b="To optimize and solve problems.",
                option_c="To do nothing.",
                option_d="None of the above.",
                correct_answer=1
            )
            db.add(quiz)
            db.commit()

    db.close()
    print("Database seeded successfully.")

if __name__ == "__main__":
    seed_db()
