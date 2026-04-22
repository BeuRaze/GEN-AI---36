import google.generativeai as genai
from config import get_settings
import logging

logger = logging.getLogger(__name__)
settings = get_settings()
genai.configure(api_key=settings.google_api_key)


async def enhance_prompt(user_prompt: str) -> str:
    model = genai.GenerativeModel(settings.google_model)
    
    prompt = f"""You are a world-class automotive concept designer.
Transform this basic car description into a hyper-detailed image generation prompt.
Include: lighting, camera angle, environment, surface finish, materials, automotive design terms.
Max 80 words. Output ONLY the enhanced prompt, nothing else.

Input: {user_prompt}"""

    response = model.generate_content(prompt)
    return response.text.strip()


async def generate_narrative(user_prompt: str, enhanced_prompt: str) -> str:
    model = genai.GenerativeModel(settings.google_model)

    prompt = f"""You are the lead designer at a prestigious automotive concept studio.
Write a compelling concept narrative with these EXACT sections:

## Design Philosophy
2-3 sentences on visual language and inspiration.

## Exterior Architecture
3-4 sentences on body lines and key design elements.

## Powertrain & Performance
2-3 sentences on drivetrain and performance targets.

## Interior Vision
2-3 sentences on cockpit design and materials.

## Innovation Highlights
3 bullet points of unique features.

Write like a luxury OEM press release. Be specific with numbers. 250-300 words total.

Original concept: {user_prompt}
Visual description: {enhanced_prompt}"""

    response = model.generate_content(prompt)
    return response.text.strip()