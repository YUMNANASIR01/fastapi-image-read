from fastapi import FastAPI
from src.routes import analyze
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="My FastAPI Application",
    description="This is a sample FastAPI application with a custom title and description.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://fastapi-image-read-zgwa.vercel.app/"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze.router)

@app.get("/")
async def read_root():
    return {"endpoint" : {
        "POST/analyze": "upload an image for response",
        "GET/analyze{id}": "Retrieve a specific analysis by its ID"
    }}
