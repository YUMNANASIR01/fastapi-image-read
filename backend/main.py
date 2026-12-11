from fastapi import FastAPI
from src.routes import analyze

app = FastAPI(
    title="My FastAPI Application",
    description="This is a sample FastAPI application with a custom title and description.",
)

app.include_router(analyze.router)

@app.get("/")
async def read_root():
    return {"endpoint" : {
        "POST/analyze": "upload an image for response",
        "GET/analyze{id}": "Retrieve a specific analysis by its ID"
    }}
