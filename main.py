
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from jobfeed.feed import load, search

app = FastAPI(
    title="JobFeed API",
    description="Search jobs for freshers and early-career professionals.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://beep-jobfeed-assignment1.vercel.app",
        "https://beep-jobfeed-ui.vercel.app"
    ],
    allow_methods=["GET"],
    allow_headers=["*"],
)

DATA_PATH = Path(__file__).resolve().parent / "data" / "jobs.json"

jobs = load(DATA_PATH)


@app.get("/")
def home():
    return {
        "message": "Welcome to JobFeed API",
        "documentation": "/docs"
    }


@app.get("/jobs")
def get_jobs(
    city: str | None = None,
    q: str | None = None,
    fresher_only: bool = True
):
    return search(
        jobs,
        city=city,
        role_contains=q,
        fresher_only=fresher_only
    )


@app.get("/cities")
def get_cities():
    return sorted({
        job["city"]
        for job in search(jobs, fresher_only=False)
    })
