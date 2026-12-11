
# src\routes\analyze.py

from fastapi import APIRouter, Form, HTTPException, UploadFile
import base64

from src.services.llm_image_read import read_image

router = APIRouter(
    prefix="/analyze",
    tags=["analyze"]
)


@router.post("/")
async def analyze_image(file: UploadFile, question: str | None = Form(None)):

    # 1. Check image type
    allowed_types = ["image/jpeg", "image/png"]

    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only JPEG and PNG allowed"
        )

    # 2. Read image in bytes
    content = await file.read()

    # 3. Convert bytes into Base64 string
    base64_image = base64.b64encode(content).decode("utf-8")

    # 4. Send Base64 string to Gemini
    llm_res = await read_image(base64_image, file.content_type, question)

    return {
        "message": "Image analyzed successfully",
        "result": llm_res
    }








# # src\routes\analyze.py

# from fastapi import APIRouter, Form, HTTPException, UploadFile
# import base64
# import rich

# from src.services.llm_image_read import read_image

# router = APIRouter(
#     prefix="/analyze",
#     tags=["analyze"]
# )
# # localhost:8000/analyze
# @router.post("/")
# async def analyze_image(file: UploadFile):
#     """validate and analyze the image uploaded"""

#     # 1. Check image type
#     allowed_types= ["image/jpeg", "image/png"]
    
#     if file.content_type not in allowed_types:
#         raise HTTPException(status_code=400, detail="Only JPEG and PNG allowed")

# #   2. Read the file content of image in bytes
#     content = await file.read()
    
#  #  3. convert by based 64 to string
#     base64_image = base64.b64encode(content).decode("utf-8")
#     # 4.create a data uri for the image 
#     image_uri = f"data:{file.content_type};base64,{base64_image}"
    
#     llm_res= await read_image(image_uri)
    
    
 
  