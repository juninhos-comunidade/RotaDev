from fastapi import FastAPI
from app.modules.badges.routes import router as badges_router
from app.modules.trails.routes import router as trails_router

app = FastAPI(
    title="RotaDev API",
    description="API da plataforma RotaDev",
    version="1.0.0"
)

app.include_router(badges_router)
app.include_router(trails_router)


@app.get("/")
def home():
    return {
        "message": "API RotaDev funcionando"
    }