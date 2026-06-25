"""Verificação do JWT do Supabase no backend.

Usa o SDK do Supabase (service_role) para validar o token do usuário,
eliminando a necessidade de gerenciar o JWT Secret manualmente.
"""
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from app.supabase_client import get_supabase

import base64
import json
import time

_bearer = HTTPBearer(auto_error=True)



_verified_tokens_cache = {}


def verify_supabase_token(token: str) -> dict:
    now = time.time()


    if token in _verified_tokens_cache:
        user_dict, expire_at = _verified_tokens_cache[token]
        if now < expire_at:
            return user_dict
        else:
            _verified_tokens_cache.pop(token, None)

    sb = get_supabase()

    if sb is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Supabase não configurado no servidor.",
        )

    try:
        response = sb.auth.get_user(token)
    except Exception as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Token inválido: {error}",
        )

    user = response.user if hasattr(response, "user") else None

    if not user or not user.id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido ou expirado.",
        )

    display_name = (
        (user.user_metadata or {}).get("display_name")
        or (user.user_metadata or {}).get("full_name")
    )

    user_dict = {
        "uid": user.id,
        "email": user.email,
        "name": display_name,
    }


    try:
        parts = token.split(".")
        if len(parts) == 3:
            payload_b64 = parts[1]
            payload_b64 += "=" * ((4 - len(payload_b64) % 4) % 4)
            payload = json.loads(base64.urlsafe_b64decode(payload_b64).decode("utf-8"))
            token_exp = float(payload.get("exp", 0))


            cache_duration = min(token_exp - now, 300.0)
            if cache_duration > 0:
                _verified_tokens_cache[token] = (user_dict, now + cache_duration)
    except Exception:

        _verified_tokens_cache[token] = (user_dict, now + 60.0)

    return user_dict


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(_bearer),
) -> dict:
    """Dependência do FastAPI: extrai e valida o Bearer token do Supabase."""
    return verify_supabase_token(credentials.credentials)