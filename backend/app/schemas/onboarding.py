from pydantic import BaseModel, Field


class OnboardingRequest(BaseModel):
    skill_level: str
    goal: str
    daily_minutes: int = Field(gt=0, le=1440)
    learning_style: str


class OnboardingResponse(BaseModel):
    message: str
