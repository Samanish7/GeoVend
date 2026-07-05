from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from health.router import router as health_router
# Future phases will add: from chat.router import router as chat_router, etc.
# Each AI module is independent per Step 8 coding standards -- no module
# should import directly from another.

app = FastAPI(
    title="GeoVend AI Service",
    description="Handles recommendations, conversations, memory, and reasoning for GeoVend.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:8080"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)


@app.get("/")
def root():
    return {"message": "GeoVend AI Service is running"}
