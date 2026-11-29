from datetime import datetime
from typing import Any
from pydantic import BaseModel, Field


class ProfileCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=40)
    avatar: str = Field(default="lion", max_length=32)
    favorite_color: str = Field(default="#FF5E7E", max_length=20)
    age: int = Field(default=4, ge=2, le=10)


class ProfileOut(BaseModel):
    id: int
    name: str
    avatar: str
    favorite_color: str
    age: int
    stars: int
    smilies: int
    created_at: str


class ProgressCreate(BaseModel):
    profile_id: int
    subject: str = Field(..., min_length=1, max_length=40)
    item_id: str = Field(..., min_length=1, max_length=80)
    activity_type: str = Field(default="learn", max_length=40)
    stars_earned: int = Field(default=1, ge=1, le=10)


class ArtworkCreate(BaseModel):
    profile_id: int
    title: str = Field(..., min_length=1, max_length=80)
    subject: str = Field(default="drawing", max_length=40)
    mode: str = Field(default="2d-fill", max_length=30)
    image_data: str = Field(..., min_length=10, max_length=2_500_000)


class ArtworkOut(BaseModel):
    id: int
    profile_id: int
    kid_name: str
    kid_avatar: str
    title: str
    subject: str
    mode: str
    image_data: str
    created_at: str


class SubjectSummary(BaseModel):
    id: str
    title: str
    hindi_title: str
    subtitle: str
    icon: str
    color: str
    gradient: str
    badge: str
    item_count: int


class SubjectDetail(SubjectSummary):
    items: list[dict[str, Any]]
    created_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())


class BuddyChatRequest(BaseModel):
    kid_name: str = Field(default="Friend", max_length=40)
    subject: str = Field(default="general", max_length=40)
    topic: str = Field(..., min_length=1, max_length=120)


class BuddyChatResponse(BaseModel):
    reply: str
    source: str
    model: str
