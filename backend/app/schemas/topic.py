from pydantic import BaseModel


class QuestionOut(BaseModel):
    id: int
    question_text: str
    options: list[str]


class VideoOut(BaseModel):
    id: int
    title: str
    description: str | None = None
    provider: str
    external_id: str | None = None
    embed_url: str
    thumbnail_url: str | None = None
    duration_seconds: int | None = None
    order_index: int


class TopicOut(BaseModel):
    id: int
    title: str
    description: str
    youtube_url: str | None = None
    videos: list[VideoOut]
    mastery: float
    questions: list[QuestionOut]


class QuizSubmission(BaseModel):
    answers: list[int]


class MasteryResponse(BaseModel):
    mastery: float
    xp_gained: int
    leveled_up: bool
    newly_unlocked_topics: list[int]
