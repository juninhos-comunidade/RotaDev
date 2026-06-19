import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Carrega as variáveis do arquivo backend/.env (GEMINI_API_KEY, CORS_ORIGINS, etc.).
load_dotenv()

from app.modules.badges.routes import router as badges_router
from app.modules.trails.routes import router as trails_router

app = FastAPI(
    title="RotaDev API",
    description="API da plataforma RotaDev",
    version="1.0.0"
)

# Libera o frontend (Vite) para chamar a API durante o desenvolvimento.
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
app.include_router(trails_router)


@app.get("/")
def home():
    return {
        "message": "API RotaDev funcionando"
    }
