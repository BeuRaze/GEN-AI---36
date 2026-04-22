import requests
import uuid
from pathlib import Path
import logging

logger = logging.getLogger(__name__)

IMAGES_DIR = Path("./generated_images")
IMAGES_DIR.mkdir(exist_ok=True)


async def generate_car_image(enhanced_prompt: str, style: str = "photorealistic", quality: str = "hd") -> str:
    """
    Generates car image using Pollinations.ai — completely free, no API key needed.
    Uses FLUX model under the hood.
    """
    style_suffix_map = {
        "photorealistic": "ultra photorealistic automotive photography, studio lighting, 8K, car magazine",
        "concept art": "automotive concept art, professional render, design studio, Behance quality",
        "wireframe": "technical automotive blueprint, CAD wireframe, electric blue lines, dark background"
    }

    full_prompt = f"{enhanced_prompt}. {style_suffix_map.get(style, style_suffix_map['photorealistic'])}"

    # Pollinations.ai — free image generation API
    import urllib.parse
    encoded = urllib.parse.quote(full_prompt)
    url = f"https://image.pollinations.ai/prompt/{encoded}?width=1792&height=1024&nologo=true&enhance=true"

    response = requests.get(url, timeout=120)
    response.raise_for_status()

    filename = f"{uuid.uuid4().hex}.png"
    filepath = IMAGES_DIR / filename

    with open(filepath, "wb") as f:
        f.write(response.content)

    logger.info(f"Image saved: {filename}")
    return filename