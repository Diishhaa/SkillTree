from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api.routes.learning import router as learning_router
from .models.db_config import init_db, SessionLocal
from .models.database import User, Topic, Question, UserProgress, prerequisites
import json

app = FastAPI(title="SkillTree Adaptive Learning API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(learning_router, prefix="/api")

@app.on_event("startup")
def startup_event():
    init_db()
    seed_data()

def seed_data():
    db = SessionLocal()
    if db.query(User).first():
        db.close()
        return

    # Create User
    test_user = User(username="Explorer", xp=0, level=1)
    db.add(test_user)

    # Create Topics (Python Basics)
    v = Topic(name="Variables", description="Store and manipulate data values.")
    l = Topic(name="Loops", description="Repeat actions efficiently.")
    c = Topic(name="Conditionals", description="Make decisions in code.")
    f = Topic(name="Functions", description="Reusable blocks of code.")
    li = Topic(name="Lists", description="Organize data in sequences.")
    
    # Prereqs
    l.prereqs.append(v)
    c.prereqs.append(v)
    f.prereqs.extend([v, c])
    li.prereqs.extend([v, l])

    db.add_all([v, l, c, f, li])
    db.commit()

    # Questions
    questions = [
        Question(topic_id=v.id, text="How do you declare a variable in Python?", correct_answer="x = 5", options=json.dumps(["x = 5", "var x = 5", "int x = 5", "let x = 5"])),
        Question(topic_id=v.id, text="What is the type of 5.0?", correct_answer="float", options=json.dumps(["int", "float", "str", "bool"])),
        Question(topic_id=c.id, text="Which keyword is used for 'else if' in Python?", correct_answer="elif", options=json.dumps(["else if", "elif", "elseif", "ei"])),
        Question(topic_id=l.id, text="Which loop is used when the number of iterations is known?", correct_answer="for", options=json.dumps(["for", "while", "do-while", "repeat"])),
    ]
    db.add_all(questions)
    db.commit()
    db.close()

@app.get("/")
def read_root():
    return {"message": "Welcome to SkillTree API"}
