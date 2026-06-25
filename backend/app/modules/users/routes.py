from fastapi import APIRouter, Depends
from app.auth import get_current_user
from app.modules.trails.schemas import OnboardingRequest, ProfileSyncRequest
from app.modules.trails import repository as repo

router = APIRouter(tags=["Users"])


@router.post("/profile/sync")
def sync_profile(
    body: ProfileSyncRequest,
    user: dict = Depends(get_current_user),
):
    """Cria/atualiza o perfil do usuário a partir do token (chamado no login/cadastro)."""
    repo.upsert_profile(
        user["uid"],
        email=user.get("email"),
        display_name=body.display_name or user.get("name"),
    )
    return {"ok": True}


@router.post("/onboarding")
def save_onboarding_route(
    body: OnboardingRequest,
    user: dict = Depends(get_current_user),
):
    """Salva as respostas do onboarding do usuário."""
    saved = repo.save_onboarding(user["uid"], body.model_dump())
    return {"ok": True, "onboarding": saved}


@router.get("/onboarding")
def get_onboarding_route(user: dict = Depends(get_current_user)):
    """Retorna as respostas do onboarding do usuário (ou null)."""
    return {"onboarding": repo.get_onboarding(user["uid"])}