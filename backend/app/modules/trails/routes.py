from fastapi import APIRouter, HTTPException
from app.modules.trails.service import (
    get_all_trails,
    get_trail_by_id,
    calculate_progress,
    complete_step,
)
from app.modules.trails.schemas import TrailRequest, GenerateTrailResponse
from app.modules.trails.ai_generator import generate_trail
from app.modules.badges.service import check_and_grant_badges

router = APIRouter(
    prefix="/trails",
    tags=["Trails"]
)


@router.post("/generate", response_model=GenerateTrailResponse)
def generate_trail_route(request: TrailRequest):
    """Gera uma trilha de estudos personalizada com IA (Gemini) a partir do perfil."""
    return generate_trail(request)


@router.get("/")
def list_trails():
    trails = get_all_trails()

    return {
        "total": len(trails),
        "trails": trails
    }


@router.get("/{trail_id}")
def get_trail(trail_id: int):
    trail = get_trail_by_id(trail_id)

    if trail is None:
        raise HTTPException(
            status_code=404,
            detail="Trilha não encontrada."
        )

    progress = calculate_progress(trail["steps"])

    return {
        "trail": trail,
        "progress": progress
    }


@router.patch("/{trail_id}/steps/{step_id}/complete")
def complete_trail_step(trail_id: int, step_id: int):
    result = complete_step(trail_id, step_id)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Trilha ou etapa não encontrada."
        )

    completed_steps = 0

    for step in result["trail"]["steps"]:
        if step["completed"]:
            completed_steps += 1

    user_id = result["trail"]["user_id"]

    new_badges = check_and_grant_badges(
        user_id=user_id,
        completed_steps=completed_steps,
        progress=result["progress"]
    )

    return {
        "message": "Etapa concluída com sucesso.",
        "completed_step": result["completed_step"],
        "progress": result["progress"],
        "new_badges": new_badges,
        "trail": result["trail"]
    }