from fastapi import APIRouter, HTTPException, BackgroundTasks
from fastapi.responses import StreamingResponse
from models.schemas import GenerateRequest, GenerateResponse
from services.llm_service import enhance_prompt, generate_narrative
from services.image_service import generate_car_image
from services.vector_service import store_concept
import asyncio
import json
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api", tags=["generation"])


@router.post("/generate", response_model=GenerateResponse)
async def generate_concept(request: GenerateRequest):
    """
    Full concept generation pipeline:
    1. Enhance user prompt with automotive terminology
    2. Generate narrative (LLM)
    3. Generate image (DALL-E)
    4. Store in ChromaDB
    5. Return full concept
    """
    try:
        logger.info(f"Generating concept for: {request.prompt}")

        # Step 1: Enhance prompt
        enhanced_prompt = await enhance_prompt(request.prompt)
        logger.info(f"Enhanced prompt: {enhanced_prompt}")

        # Step 2 & 3: Run narrative + image generation concurrently
        narrative_task = generate_narrative(request.prompt, enhanced_prompt)
        image_task = generate_car_image(enhanced_prompt, request.style, request.quality)

        narrative, image_filename = await asyncio.gather(narrative_task, image_task)

        # Step 4: Store in vector DB
        concept_id = await store_concept(
            prompt=request.prompt,
            enhanced_prompt=enhanced_prompt,
            narrative=narrative,
            image_filename=image_filename,
            style=request.style
        )

        return GenerateResponse(
            id=concept_id,
            prompt=request.prompt,
            enhanced_prompt=enhanced_prompt,
            narrative=narrative,
            image_url=f"/images/{image_filename}",
            style=request.style,
            created_at=""
        )

    except Exception as e:
        logger.error(f"Generation failed: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Generation failed: {str(e)}")


@router.post("/generate/stream")
async def generate_concept_stream(request: GenerateRequest):
    """
    Streaming version of concept generation.
    Sends Server-Sent Events so the frontend can show real-time progress.
    """
    async def event_stream():
        try:
            # Phase 1: Enhancing
            yield f"data: {json.dumps({'phase': 'enhancing', 'message': 'Enhancing your concept...'})}\n\n"
            enhanced_prompt = await enhance_prompt(request.prompt)
            yield f"data: {json.dumps({'phase': 'enhanced', 'enhanced_prompt': enhanced_prompt})}\n\n"

            # Phase 2: Generating narrative + image concurrently
            yield f"data: {json.dumps({'phase': 'generating', 'message': 'Generating narrative and visual...'})}\n\n"

            narrative_task = generate_narrative(request.prompt, enhanced_prompt)
            image_task = generate_car_image(enhanced_prompt, request.style, request.quality)

            narrative, image_filename = await asyncio.gather(narrative_task, image_task)

            yield f"data: {json.dumps({'phase': 'storing', 'message': 'Finalizing concept...'})}\n\n"

            concept_id = await store_concept(
                prompt=request.prompt,
                enhanced_prompt=enhanced_prompt,
                narrative=narrative,
                image_filename=image_filename,
                style=request.style
            )

            result = {
                'phase': 'complete',
                'data': {
                    'id': concept_id,
                    'prompt': request.prompt,
                    'enhanced_prompt': enhanced_prompt,
                    'narrative': narrative,
                    'image_url': f'/images/{image_filename}',
                    'style': request.style
                }
            }
            yield f"data: {json.dumps(result)}\n\n"

        except Exception as e:
            yield f"data: {json.dumps({'phase': 'error', 'message': str(e)})}\n\n"

    return StreamingResponse(
        event_stream(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"}
    )
