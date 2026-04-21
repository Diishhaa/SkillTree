from pydantic import BaseModel


class QuestionOut(BaseModel):
    id: int
    question_text: str
    options: list[str]


class TopicOut(BaseModel):
    id: int
    title: str
    description: str
    youtube_url: str
    mastery: float
    questions: list[QuestionOut]


class QuizSubmission(BaseModel):
    answers: list[int]


class MasteryResponse(BaseModel):
    mastery: float
    xp_gained: int
    leveled_up: bool
    newly_unlocked_topics: list[int]
