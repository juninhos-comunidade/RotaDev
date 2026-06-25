"""Persistência dos interesses do usuário no Supabase (usa a service_role, ignora RLS)."""
from typing import Optional

from app.supabase_client import get_supabase






def get_interesses(uid: str) -> list[dict]:
    """Retorna todos os interesses do usuário."""
    sb = get_supabase()
    if sb is None:
        return []

    res = (
        sb.table("interesses")
        .select("*")
        .eq("user_id", uid)
        .order("created_at")
        .execute()
    )
    return res.data or []


def add_interesse(uid: str, tecnologia: str) -> tuple[Optional[dict], Optional[str]]:
    """
    Insere um novo interesse para o usuário.

    Retorna (interesse, None) em caso de sucesso ou
    (None, mensagem_de_erro) se a tecnologia já estiver cadastrada.
    """
    sb = get_supabase()
    if sb is None:
        return None, "Supabase não configurado."


    existing = (
        sb.table("interesses")
        .select("id")
        .eq("user_id", uid)
        .ilike("tecnologia", tecnologia)
        .execute()
    )
    if existing.data:
        return None, "Tecnologia já cadastrada."

    res = (
        sb.table("interesses")
        .insert({"user_id": uid, "tecnologia": tecnologia})
        .execute()
    )
    return (res.data[0] if res.data else None), None


def update_interesse(uid: str, interesse_id: str, tecnologia: str) -> Optional[dict]:
    """
    Atualiza o nome da tecnologia de um interesse.
    Valida que o interesse pertence ao usuário antes de atualizar.
    Retorna None se não encontrado ou não pertence ao usuário.
    """
    sb = get_supabase()
    if sb is None:
        return None


    check = (
        sb.table("interesses")
        .select("id")
        .eq("id", interesse_id)
        .eq("user_id", uid)
        .execute()
    )
    if not check.data:
        return None

    res = (
        sb.table("interesses")
        .update({"tecnologia": tecnologia})
        .eq("id", interesse_id)
        .execute()
    )
    return res.data[0] if res.data else None


def delete_interesse(uid: str, interesse_id: str) -> Optional[dict]:
    """
    Remove um interesse do usuário.
    Valida que o interesse pertence ao usuário antes de deletar.
    Retorna o registro removido ou None se não encontrado.
    """
    sb = get_supabase()
    if sb is None:
        return None


    check = (
        sb.table("interesses")
        .select("id")
        .eq("id", interesse_id)
        .eq("user_id", uid)
        .execute()
    )
    if not check.data:
        return None

    res = (
        sb.table("interesses")
        .delete()
        .eq("id", interesse_id)
        .execute()
    )
    return res.data[0] if res.data else None