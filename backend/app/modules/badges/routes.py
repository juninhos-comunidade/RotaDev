from fastapi import APIRouter
from app.modules.badges.fake_data import BADGES

router = APIRouter(
    prefix="/badges",
    tags=["Badges"]
)


@router.get("/")
def list_badges():
    return {
        "total": len(BADGES),
        "badges": BADGES
    }