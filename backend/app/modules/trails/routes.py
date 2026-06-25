from fastapi import APIRouter, HTTPException, Depends
from app.auth import get_current_user
from app.modules.trails.schemas import TrailRequest
from app.modules.trails.ai_generator import generate_trail
from app.modules.trails import repository as repo

router = APIRouter(
    prefix="/trails",
    tags=["Trails"]
)


@router.post("/generate")
def generate_trail_route(
    request: TrailRequest,
    user: dict = Depends(get_current_user),
):
    """Gera uma trilha personalizada com IA e salva como a trilha ativa do usuário."""
    result = generate_trail(request)


    repo.upsert_profile(user["uid"], email=user.get("email"), display_name=user.get("name"))
    saved = repo.save_generated_trail(user["uid"], result.trail, result.generated_by)

    return {
        "generated_by": result.generated_by,
        "trail": saved,
    }


@router.get("/me")
def get_my_trail(user: dict = Depends(get_current_user)):
    """Retorna a trilha ativa do usuário (com módulos, projetos e progresso)."""
    trail = repo.get_active_trail(user["uid"])

    if trail is None:
        return {"trail": None}

    return {
        "trail": trail,
        "badges": repo.get_user_badges(user["uid"]),
    }


@router.patch("/modules/{module_id}/complete")
def complete_module_route(
    module_id: str,
    user: dict = Depends(get_current_user),
):
    """Marca um módulo (etapa da semana) como concluído e atualiza os badges."""
    result = repo.complete_module(user["uid"], module_id)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Etapa não encontrada ou não pertence a você.",
        )

    return {
        "message": "Etapa concluída com sucesso.",
        "progress": result["progress"],
        "completed_steps": result["completed_steps"],
        "new_badges": result["new_badges"],
        "trail": result["trail"],
    }


@router.get("")
def get_all_user_trails(user: dict = Depends(get_current_user)):
    """Retorna a lista de todas as trilhas do usuário."""
    return {"trails": repo.get_all_trails(user["uid"])}


@router.post("/{trail_id}/activate")
def activate_trail_route(trail_id: str, user: dict = Depends(get_current_user)):
    """Define a trilha com ID especificado como a trilha ativa do usuário."""
    success = repo.set_active_trail(user["uid"], trail_id)
    if not success:
        raise HTTPException(
            status_code=404,
            detail="Trilha não encontrada ou não pertence ao usuário.",
        )
    return {
        "message": "Trilha ativada com sucesso.",
        "trail": repo.get_active_trail(user["uid"]),
    }