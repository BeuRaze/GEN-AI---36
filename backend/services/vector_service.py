import chromadb
import uuid
from datetime import datetime
from typing import List, Optional
from models.schemas import ConceptMetadata, SearchResult
from config import get_settings
import logging

logger = logging.getLogger(__name__)
settings = get_settings()

_client = None
_collection = None


def get_chroma_collection():
    global _client, _collection
    if _collection is not None:
        return _collection

    _client = chromadb.PersistentClient(path=settings.chroma_persist_dir)

    # Uses free built-in embeddings — no API key needed
    _collection = _client.get_or_create_collection(
        name="automotive_concepts",
        metadata={"hnsw:space": "cosine"}
    )

    logger.info("ChromaDB collection initialized")
    return _collection


async def store_concept(prompt, enhanced_prompt, narrative, image_filename, style) -> str:
    collection = get_chroma_collection()
    concept_id = uuid.uuid4().hex
    created_at = datetime.utcnow().isoformat()
    document_text = f"{prompt} {enhanced_prompt} {narrative}"

    collection.add(
        ids=[concept_id],
        documents=[document_text],
        metadatas=[{
            "id": concept_id,
            "prompt": prompt,
            "enhanced_prompt": enhanced_prompt,
            "narrative": narrative,
            "image_url": f"/images/{image_filename}",
            "style": style,
            "created_at": created_at
        }]
    )
    return concept_id


def get_all_concepts(limit: int = 50) -> List[ConceptMetadata]:
    collection = get_chroma_collection()
    results = collection.get(limit=limit, include=["metadatas"])
    if not results["metadatas"]:
        return []
    concepts = [ConceptMetadata(**m) for m in results["metadatas"]]
    concepts.sort(key=lambda x: x.created_at, reverse=True)
    return concepts


def search_concepts(query: str, top_k: int = 6) -> List[SearchResult]:
    collection = get_chroma_collection()
    count = collection.count()
    if count == 0:
        return []
    results = collection.query(
        query_texts=[query],
        n_results=min(top_k, count),
        include=["metadatas", "distances"]
    )
    return [
        SearchResult(concept=ConceptMetadata(**m), similarity_score=round(1 - d, 3))
        for m, d in zip(results["metadatas"][0], results["distances"][0])
    ]


def get_concept_by_id(concept_id: str) -> Optional[ConceptMetadata]:
    collection = get_chroma_collection()
    results = collection.get(ids=[concept_id], include=["metadatas"])
    if not results["metadatas"]:
        return None
    return ConceptMetadata(**results["metadatas"][0])