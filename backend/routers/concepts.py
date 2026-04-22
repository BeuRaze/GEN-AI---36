from fastapi import APIRouter, HTTPException, Query
from models.schemas import ConceptMetadata, SearchRequest, SearchResult
from services.vector_service import get_all_concepts, search_concepts, get_concept_by_id
from typing import List
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/concepts", tags=["concepts"])


@router.get("/", response_model=List[ConceptMetadata])
async def list_concepts(limit: int = Query(default=50, ge=1, le=100)):
    """Returns all stored concepts sorted by newest first."""
    return get_all_concepts(limit=limit)


@router.post("/search", response_model=List[SearchResult])
async def semantic_search(request: SearchRequest):
    """
    Semantic vector search — finds concepts by meaning, not just keywords.
    'Fast red supercar' will match 'Ferrari-inspired sports car' etc.
    """
    results = search_concepts(query=request.query, top_k=request.top_k)
    return results


@router.get("/{concept_id}", response_model=ConceptMetadata)
async def get_concept(concept_id: str):
    """Fetches a single concept by its ID."""
    concept = get_concept_by_id(concept_id)
    if not concept:
        raise HTTPException(status_code=404, detail="Concept not found")
    return concept
