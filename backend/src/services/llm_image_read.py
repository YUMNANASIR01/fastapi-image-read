
# src\services\llm_image_read.py

import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

gemini_api_key = os.getenv("GEMINI_API_KEY")

client = genai.Client(api_key=gemini_api_key)


async def read_image(base64_image: str, mime_type: str, question: str | None = None):
    prompt_text = (
        question.strip()
        if question and question.strip()
        else "Describe what is shown in this image, and how to take care and keep these lives safe"
    )

    # Read image using Gemini
    response = client.interactions.create(
        model="gemini-2.5-flash",
        input=[
            {
                "type": "text",
                "text": prompt_text
            },
            {
                "type": "image",
                "data": base64_image,
                "mime_type": mime_type
            }
        ]
    )

    return response.output_text
