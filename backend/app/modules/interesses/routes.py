"""Rotas FastAPI para o módulo de interesses (HU04).

Substitui o Blueprint Flask do código original da feature/hu04,
adicionando autenticação real via Firebase e validação Pydantic.
"""
from fastapi import APIRouter, Depends, HTTPException, status

from app.auth import get_current_user
from app.modules.interesses.schemas import InteresseCreate, InteresseUpdate
from app.modules.interesses import repository as repo

router = APIRouter(
    prefix="/interesses",
    tags=["Interesses"],
)


@router.get("/")
def listar_interesses(user: dict = Depends(get_current_user)):
    """Retorna todos os interesses em tecnologias do usuário autenticado."""
    return {"interesses": repo.get_interesses(user["uid"])}


@router.post("/", status_code=status.HTTP_201_CREATED)
def adicionar_interesse(
    body: InteresseCreate,
    user: dict = Depends(get_current_user),
):
    """Adiciona uma nova tecnologia à lista de interesses do usuário.

    Retorna 409 se a tecnologia já estiver cadastrada.
    """
    interesse, erro = repo.add_interesse(user["uid"], body.tecnologia)

    if erro:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=erro)

    return interesse


@router.put("/{interesse_id}")
def editar_interesse(
    interesse_id: str,
    body: InteresseUpdate,
    user: dict = Depends(get_current_user),
):
    """Atualiza o nome de um interesse existente do usuário.

    Retorna 404 se o interesse não existir ou não pertencer ao usuário.
    """
    atualizado = repo.update_interesse(user["uid"], interesse_id, body.tecnologia)

    if atualizado is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Interesse não encontrado ou não pertence a você.",
        )

    return atualizado


@router.delete("/{interesse_id}", status_code=status.HTTP_200_OK)
def remover_interesse(
    interesse_id: str,
    user: dict = Depends(get_current_user),
):
    """Remove um interesse da lista do usuário.

    Retorna 404 se o interesse não existir ou não pertencer ao usuário.
    """
    removido = repo.delete_interesse(user["uid"], interesse_id)

    if removido is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Interesse não encontrado ou não pertence a você.",
        )

    return {"message": "Interesse removido com sucesso.", "removido": removido}