"""Schemas Pydantic para o módulo de interesses (HU04)."""
from typing import Optional
from pydantic import BaseModel, Field


class InteresseCreate(BaseModel):
    """Payload para criar um interesse."""
    tecnologia: str = Field(..., description="Nome da tecnologia ou área de interesse.")


class InteresseUpdate(BaseModel):
    """Payload para atualizar um interesse existente."""
    tecnologia: str = Field(..., description="Novo nome da tecnologia.")


class InteresseResponse(BaseModel):
    """Shape da resposta de um interesse."""
    id: str
    user_id: str
    tecnologia: str
    created_at: Optional[str] = None