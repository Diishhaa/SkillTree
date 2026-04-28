from pydantic import BaseModel, ConfigDict


class CourseTopicOut(BaseModel):
    id: int
    title: str
    youtube_url: str | None = None
    video_count: int = 0
    mastery: float
    unlocked: bool


class ModuleOut(BaseModel):
    id: int
    title: str
    order_index: int
    topics: list[CourseTopicOut]


class CourseOut(BaseModel):
    id: int
    title: str
    description: str
    thumbnail_url: str | None
    modules: list[ModuleOut]


class SkillTreeNode(BaseModel):
    topic_id: int
    title: str
    mastery: float
    unlocked: bool
    completed: bool
    prerequisites: list[int]


class CourseDetailOut(CourseOut):
    model_config = ConfigDict(from_attributes=True)
