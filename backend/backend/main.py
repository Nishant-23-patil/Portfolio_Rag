import os
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from backend.rag_engine import (
    ChatRequest,
    answer_question,
    close_knowledge_base,
    get_knowledge_base,
)


PROJECT_ROOT = Path(__file__).resolve().parents[1]
FRONTEND_INDEX = PROJECT_ROOT / "frountend" / "index.html"
RESUME_PATH = PROJECT_ROOT / "Nishant_Chaudhari_GenAI.pdf"


def _frontend_origins() -> list[str]:
    configured_origins = os.getenv("FRONTEND_ORIGINS", "")
    origins = {"http://localhost:5173", "http://127.0.0.1:5173"}
    origins.update(
        origin.strip().rstrip("/")
        for origin in configured_origins.split(",")
        if origin.strip()
    )
    return sorted(origins)


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    get_knowledge_base()
    try:
        yield
    finally:
        close_knowledge_base()


app = FastAPI(lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=_frontend_origins(),
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/")
def home():
    if not FRONTEND_INDEX.is_file():
        raise HTTPException(status_code=404, detail="Frontend index.html was not found.")
    return FileResponse(FRONTEND_INDEX, media_type="text/html")


@app.get("/resume.pdf")
def resume_pdf():
    if not RESUME_PATH.is_file():
        raise HTTPException(status_code=404, detail="Candidate resume PDF was not found.")
    return FileResponse(RESUME_PATH, media_type="application/pdf")


@app.post("/api/chat")
@app.post("/chat", include_in_schema=False)
def chat(request: ChatRequest):
    return answer_question(request.message, request.history)
