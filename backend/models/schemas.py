from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class GenerateRequest(BaseModel):
    prompt: str = Field(..., min_length=5, max_length=500)
    style: Optional[str] = Field(default="photorealistic")
    quality: Optional[str] = Field(default="hd")


class ConceptMetadata(BaseModel):
    id: str
    prompt: str
    enhanced_prompt: str
    narrative: str
    image_url: str
    style: str
    created_at: str


class GenerateResponse(BaseModel):
    id: str
    prompt: str
    enhanced_prompt: str
    narrative: str
    image_url: str
    style: str
    created_at: str


class SearchRequest(BaseModel):
    query: str = Field(..., min_length=2)
    top_k: Optional[int] = Field(default=6, ge=1, le=20)


class SearchResult(BaseModel):
    concept: ConceptMetadata
    similarity_score: float


class ErrorResponse(BaseModel):
    detail: str
    code: str
