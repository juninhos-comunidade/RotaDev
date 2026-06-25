import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


load_dotenv()

from app.modules.badges.routes import router as badges_router
from app.modules.interesses.routes import router as interesses_router
from app.modules.trails.routes import router as trails_router
from app.modules.users.routes import router as users_router

app = FastAPI(
    title="RotaDev API",
    description="API da plataforma RotaDev",
    version="1.0.0"
)


cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173")
allow_origins = [origin.strip() for origin in cors_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(badges_router)
app.include_router(interesses_router)
app.include_router(trails_router)
app.include_router(users_router)


@app.get("/")
def home():
    return {
        "message": "API RotaDev funcionando"
    }