"""Persistência das trilhas no Supabase (usa a service_role, ignora RLS)."""
from typing import Optional

from app.supabase_client import get_supabase
from app.modules.trails.schemas import GeneratedTrail






def upsert_profile(uid: str, email: Optional[str] = None, display_name: Optional[str] = None):
    sb = get_supabase()
    if sb is None:
        return None

    payload = {"id": uid}
    if email is not None:
        payload["email"] = email
    if display_name is not None:
        payload["display_name"] = display_name

    sb.table("profiles").upsert(payload).execute()
    return uid






def save_onboarding(uid: str, data: dict) -> Optional[dict]:
    """Salva (upsert) as respostas do onboarding do usuário."""
    sb = get_supabase()
    if sb is None:
        return None

    upsert_profile(uid)

    payload = {"user_id": uid, **data}
    res = sb.table("onboarding").upsert(payload).execute()
    return res.data[0] if res.data else None


def get_onboarding(uid: str) -> Optional[dict]:
    sb = get_supabase()
    if sb is None:
        return None

    res = sb.table("onboarding").select("*").eq("user_id", uid).execute()
    return res.data[0] if res.data else None






def grant_badge(uid: str, badge_code: str) -> Optional[dict]:
    """Concede um badge ao usuário (ignora se já tiver). Retorna o badge concedido."""
    sb = get_supabase()
    if sb is None:
        return None

    existing = (
        sb.table("user_badges")
        .select("id")
        .eq("user_id", uid)
        .eq("badge_code", badge_code)
        .execute()
    )
    if existing.data:
        return None

    sb.table("user_badges").insert({"user_id": uid, "badge_code": badge_code}).execute()

    badge = sb.table("badges").select("*").eq("code", badge_code).execute()
    return badge.data[0] if badge.data else {"code": badge_code}


def check_and_grant_badges(uid: str, completed_steps: int, progress: int) -> list[dict]:
    new_badges = []

    if completed_steps >= 1:
        badge = grant_badge(uid, "first_step")
        if badge:
            new_badges.append(badge)

    if completed_steps >= 5:
        badge = grant_badge(uid, "five_steps")
        if badge:
            new_badges.append(badge)

    if progress == 100:
        badge = grant_badge(uid, "trail_completed")
        if badge:
            new_badges.append(badge)

    return new_badges


def get_user_badges(uid: str) -> list[dict]:
    sb = get_supabase()
    if sb is None:
        return []

    res = (
        sb.table("user_badges")
        .select("badge_code, earned_at, badges(code, title, description, icon)")
        .eq("user_id", uid)
        .execute()
    )
    return res.data or []






def save_generated_trail(uid: str, generated: GeneratedTrail, generated_by: str) -> dict:
    """Salva a trilha gerada e a torna a trilha ativa do usuário."""
    sb = get_supabase()
    if sb is None:
        raise RuntimeError("Supabase não configurado.")


    upsert_profile(uid)


    sb.table("trails").update({"is_active": False}).eq("user_id", uid).execute()

    trail_row = (
        sb.table("trails")
        .insert(
            {
                "user_id": uid,
                "title": generated.title,
                "description": generated.description,
                "level": generated.level,
                "study_time": generated.study_time,
                "technologies": generated.technologies,
                "total_weeks": generated.total_weeks,
                "generated_by": generated_by,
                "final_project": generated.final_project.model_dump(),
                "is_active": True,
            }
        )
        .execute()
    )
    trail_id = trail_row.data[0]["id"]

    modules_payload = [
        {
            "trail_id": trail_id,
            "week": m.week,
            "title": m.title,
            "goal": m.goal,
            "topics": m.topics,
            "contents": [c.model_dump() for c in m.contents],
            "project": m.project,
            "completed": False,
        }
        for m in generated.modules
    ]
    if modules_payload:
        sb.table("trail_modules").insert(modules_payload).execute()

    projects_payload = [
        {
            "trail_id": trail_id,
            "position": index,
            "title": p.title,
            "description": p.description,
            "difficulty": p.difficulty,
            "technologies": p.technologies,
            "objective": p.objective,
            "requirements": p.requirements,
            "steps": p.steps,
            "deliverables": p.deliverables,
            "bonus": p.bonus,
        }
        for index, p in enumerate(generated.projects)
    ]
    if projects_payload:
        sb.table("trail_projects").insert(projects_payload).execute()


    grant_badge(uid, "first_route")

    return get_active_trail(uid)


def get_active_trail(uid: str) -> Optional[dict]:
    """Retorna a trilha ativa do usuário com módulos, projetos e progresso."""
    sb = get_supabase()
    if sb is None:
        return None

    trail_res = (
        sb.table("trails")
        .select("*")
        .eq("user_id", uid)
        .eq("is_active", True)
        .order("created_at", desc=True)
        .limit(1)
        .execute()
    )
    if not trail_res.data:
        return None

    trail = trail_res.data[0]
    trail_id = trail["id"]

    modules = (
        sb.table("trail_modules")
        .select("*")
        .eq("trail_id", trail_id)
        .order("week")
        .execute()
    ).data or []

    projects = (
        sb.table("trail_projects")
        .select("*")
        .eq("trail_id", trail_id)
        .order("position")
        .execute()
    ).data or []

    completed = sum(1 for m in modules if m["completed"])
    total = len(modules)
    progress = round((completed / total) * 100) if total else 0

    trail["modules"] = modules
    trail["projects"] = projects
    trail["progress"] = progress
    trail["completed_steps"] = completed

    return trail


def complete_module(uid: str, module_id: str) -> Optional[dict]:
    """Marca um módulo como concluído (validando o dono) e atualiza badges."""
    sb = get_supabase()
    if sb is None:
        return None


    module_res = (
        sb.table("trail_modules")
        .select("id, trail_id, trails(user_id)")
        .eq("id", module_id)
        .execute()
    )
    if not module_res.data:
        return None

    module = module_res.data[0]
    owner = (module.get("trails") or {}).get("user_id")
    if owner != uid:
        return None

    sb.table("trail_modules").update({"completed": True}).eq("id", module_id).execute()

    trail = get_active_trail(uid)
    new_badges = check_and_grant_badges(
        uid,
        completed_steps=trail["completed_steps"],
        progress=trail["progress"],
    )

    return {
        "progress": trail["progress"],
        "completed_steps": trail["completed_steps"],
        "new_badges": new_badges,
        "trail": trail,
    }


def get_all_trails(uid: str) -> list[dict]:
    """Retorna todas as trilhas salvas do usuário (com id, title, is_active, created_at)."""
    sb = get_supabase()
    if sb is None:
        return []

    res = (
        sb.table("trails")
        .select("id, title, is_active, created_at")
        .eq("user_id", uid)
        .order("created_at", desc=True)
        .execute()
    )
    return res.data or []


def set_active_trail(uid: str, trail_id: str) -> bool:
    """Define a trilha especificada como ativa e desativa todas as outras."""
    sb = get_supabase()
    if sb is None:
        return False


    sb.table("trails").update({"is_active": False}).eq("user_id", uid).execute()


    res = (
        sb.table("trails")
        .update({"is_active": True})
        .eq("user_id", uid)
        .eq("id", trail_id)
        .execute()
    )
    return len(res.data) > 0