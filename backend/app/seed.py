import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app.models.course import Course, Module
from app.models.database import Base, SessionLocal, engine
from app.models.progress import UserTopicProgress
from app.models.topic import Question, Topic
from app.models.user import User
from app.models.video import Video


def seed(reset: bool = False) -> None:
    if reset:
        Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        course = Course(
            id=1,
            title="Web Development Fundamentals",
            description="Learn the core building blocks of the web through HTML, CSS, and JavaScript topics.",
            thumbnail_url=None,
        )
        db.merge(course)

        modules = [
            Module(id=1, course_id=1, title="HTML Basics", order_index=1),
            Module(id=2, course_id=1, title="CSS Basics", order_index=2),
            Module(id=3, course_id=1, title="JavaScript Basics", order_index=3),
        ]
        for module in modules:
            db.merge(module)

        topics = [
            Topic(
                id=1,
                module_id=1,
                title="What is HTML?",
                description="Understand what HTML is and how it structures content on the web.",
                youtube_url="https://www.youtube.com/embed/UB1O30fR-EE",
                order_index=1,
                prerequisite_ids="[]",
                xp_reward=50,
            ),
            Topic(
                id=2,
                module_id=1,
                title="HTML Tags & Structure",
                description="Learn about common HTML tags and how to build a valid document structure.",
                youtube_url="https://www.youtube.com/embed/salY_Sm6mv4",
                order_index=2,
                prerequisite_ids="[1]",
                xp_reward=50,
            ),
            Topic(
                id=3,
                module_id=1,
                title="HTML Forms",
                description="Explore the HTML elements used to collect input from users.",
                youtube_url="https://www.youtube.com/embed/fNcJuPIZ2WE",
                order_index=3,
                prerequisite_ids="[2]",
                xp_reward=50,
            ),
            Topic(
                id=4,
                module_id=2,
                title="Introduction to CSS",
                description="See how CSS styles a page with selectors, properties, and values.",
                youtube_url="https://www.youtube.com/embed/yfoY53QXEnI",
                order_index=1,
                prerequisite_ids="[1]",
                xp_reward=50,
            ),
            Topic(
                id=5,
                module_id=2,
                title="CSS Box Model",
                description="Understand margin, border, padding, and content sizing.",
                youtube_url="https://www.youtube.com/embed/rIO5326FgPE",
                order_index=2,
                prerequisite_ids="[4]",
                xp_reward=50,
            ),
            Topic(
                id=6,
                module_id=2,
                title="CSS Flexbox",
                description="Use Flexbox to align and distribute items in one dimension.",
                youtube_url="https://www.youtube.com/embed/JJSoEo8JSnc",
                order_index=3,
                prerequisite_ids="[5]",
                xp_reward=50,
            ),
            Topic(
                id=7,
                module_id=3,
                title="Intro to JavaScript",
                description="Get started with JavaScript syntax and how it runs in the browser.",
                youtube_url="https://www.youtube.com/embed/hdI2bqOjy3c",
                order_index=1,
                prerequisite_ids="[4]",
                xp_reward=50,
            ),
            Topic(
                id=8,
                module_id=3,
                title="Variables & Data Types",
                description="Learn how JavaScript stores values and works with types.",
                youtube_url="https://www.youtube.com/embed/edlFjlzxkSI",
                order_index=2,
                prerequisite_ids="[7]",
                xp_reward=50,
            ),
            Topic(
                id=9,
                module_id=3,
                title="Functions in JS",
                description="Define reusable blocks of JavaScript logic with functions.",
                youtube_url="https://www.youtube.com/embed/xUI5Tsl2JpY",
                order_index=3,
                prerequisite_ids="[8]",
                xp_reward=50,
            ),
            Topic(
                id=10,
                module_id=3,
                title="DOM Manipulation",
                description="Use JavaScript to read and update HTML elements in the DOM.",
                youtube_url="https://www.youtube.com/embed/0ik6X4DJKCc",
                order_index=4,
                prerequisite_ids="[7, 9]",
                xp_reward=50,
            ),
        ]
        for topic in topics:
            db.merge(topic)

        video_specs = [
            (1, "What is HTML?", "UB1O30fR-EE", "https://www.youtube.com/embed/UB1O30fR-EE"),
            (2, "HTML Tags & Structure", "salY_Sm6mv4", "https://www.youtube.com/embed/salY_Sm6mv4"),
            (3, "HTML Forms", "fNcJuPIZ2WE", "https://www.youtube.com/embed/fNcJuPIZ2WE"),
            (4, "Introduction to CSS", "yfoY53QXEnI", "https://www.youtube.com/embed/yfoY53QXEnI"),
            (5, "CSS Box Model", "rIO5326FgPE", "https://www.youtube.com/embed/rIO5326FgPE"),
            (6, "CSS Flexbox", "JJSoEo8JSnc", "https://www.youtube.com/embed/JJSoEo8JSnc"),
            (7, "Intro to JavaScript", "hdI2bqOjy3c", "https://www.youtube.com/embed/hdI2bqOjy3c"),
            (8, "Variables & Data Types", "edlFjlzxkSI", "https://www.youtube.com/embed/edlFjlzxkSI"),
            (9, "Functions in JS", "xUI5Tsl2JpY", "https://www.youtube.com/embed/xUI5Tsl2JpY"),
            (10, "DOM Manipulation", "0ik6X4DJKCc", "https://www.youtube.com/embed/0ik6X4DJKCc"),
        ]
        videos = [
            Video(
                id=topic_id,
                topic_id=topic_id,
                title=title,
                provider="youtube",
                external_id=external_id,
                embed_url=embed_url,
                thumbnail_url=f"https://img.youtube.com/vi/{external_id}/hqdefault.jpg",
                order_index=1,
            )
            for topic_id, title, external_id, embed_url in video_specs
        ]
        for video in videos:
            db.merge(video)

        question_specs = [
            (1, "What does HTML stand for?", ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], 0),
            (1, "Which tag creates a paragraph?", ["<div>", "<p>", "<span>", "<br>"], 1),
            (1, "HTML is a ___?", ["Programming language", "Markup language", "Stylesheet", "Framework"], 1),
            (2, "Which tag normally contains page metadata?", ["<body>", "<header>", "<head>", "<main>"], 2),
            (2, "Which HTML element is typically the largest heading?", ["<h6>", "<h1>", "<p>", "<title>"], 1),
            (2, "Which tag wraps the visible content of a page?", ["<body>", "<head>", "<html>", "<section>"], 0),
            (3, "Which element creates a text input field?", ["<label>", "<textarea>", "<input>", "<button>"], 2),
            (3, "Which attribute connects a label to an input?", ["type", "for", "name", "value"], 1),
            (3, "Which element submits a form when clicked?", ["<select>", "<option>", "<button>", "<legend>"], 2),
            (4, "What does CSS stand for?", ["Computer Style Sheets", "Creative Style Syntax", "Cascading Style Sheets", "Colorful Style Sheets"], 2),
            (4, "Which selector targets every paragraph element?", [".p", "#p", "p", "*p"], 2),
            (4, "Which CSS rule changes text color?", ["font-color", "text-color", "color", "foreground"], 2),
            (5, "Which part of the box model surrounds the border?", ["Padding", "Margin", "Content", "Outline"], 1),
            (5, "Padding is the space between the ___ and the border.", ["Margin", "Viewport", "Content", "Outline"], 2),
            (5, "Which property can make total element width include padding and border?", ["display: block", "box-sizing: border-box", "overflow: hidden", "position: relative"], 1),
            (6, "Which property turns a container into a flex container?", ["display: grid", "position: flex", "display: flex", "flex: 1"], 2),
            (6, "Which property controls item layout on the main axis?", ["align-items", "justify-content", "flex-wrap", "align-content"], 1),
            (6, "Which property changes the direction from row to column?", ["flex-direction", "flex-grow", "order", "gap"], 0),
            (7, "JavaScript primarily adds what to a webpage?", ["Static structure", "Styling rules", "Interactivity", "Database storage"], 2),
            (7, "Which keyword is used to declare a block-scoped variable?", ["var", "let", "echo", "def"], 1),
            (7, "Where does JavaScript commonly run for frontend apps?", ["Inside CSS", "In the browser", "Only on a GPU", "Inside HTML comments"], 1),
            (8, "Which value type represents true or false?", ["String", "Boolean", "Object", "Number"], 1),
            (8, "What is the result type of `42` in JavaScript?", ["string", "number", "boolean", "array"], 1),
            (8, "Which value means a variable has been declared but not assigned?", ["null", "0", "undefined", "false"], 2),
            (9, "What is a function used for?", ["Repeating styles", "Grouping reusable logic", "Declaring HTML", "Storing CSS selectors"], 1),
            (9, "Which syntax calls a function named `greet`?", ["function greet", "call greet", "greet()", "greet[]"], 2),
            (9, "What do parameters let a function receive?", ["HTML tags", "Input values", "CSS files", "DOM trees"], 1),
            (10, "What does DOM stand for?", ["Data Object Model", "Document Object Model", "Display Oriented Module", "Document Order Map"], 1),
            (10, "Which method selects an element by id?", ["document.query()", "document.getElementById()", "window.findId()", "document.selectId()"], 1),
            (10, "Which property changes visible text inside an element?", ["innerText", "classList", "styleRule", "nodeType"], 0),
        ]

        questions = [
            Question(
                id=index,
                topic_id=topic_id,
                question_text=question_text,
                options=json.dumps(options),
                correct_index=correct_index,
            )
            for index, (topic_id, question_text, options, correct_index) in enumerate(question_specs, start=1)
        ]
        for question in questions:
            db.merge(question)
        db.commit()

        print(f"Seeding complete. {len(topics)} topics, {len(videos)} videos, {len(questions)} questions inserted.")
    finally:
        db.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Seed SkillTree course content.")
    parser.add_argument("--reset", action="store_true", help="Drop all tables before seeding.")
    args = parser.parse_args()
    seed(reset=args.reset)
