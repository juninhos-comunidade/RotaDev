from typing import Optional
from pydantic import BaseModel, Field




class TrailRequest(BaseModel):
    goal: str = Field(..., description="Objetivo principal do usuário.")
    level: str = Field(..., description="Nível atual (iniciante, básico, intermediário).")
    technologies: list[str] = Field(
        default_factory=list,
        description="Tecnologias/interesses escolhidos.",
    )
    study_time: str = Field(..., description="Tempo disponível de estudo por semana.")
    learning_style: str = Field(..., description="Forma preferida de aprender.")
    extra_context: Optional[str] = Field(
        default="",
        description="Texto livre opcional com mais detalhes do usuário.",
    )




class TrailContent(BaseModel):
    title: str = Field(..., description="Nome do conteúdo recomendado.")
    type: str = Field(
        ...,
        description="Tipo do conteúdo: video, artigo, documentacao, curso ou pratica.",
    )
    url: Optional[str] = Field(
        default="",
        description="Link opcional para o conteúdo (deixe vazio se não tiver certeza).",
    )


class TrailModule(BaseModel):
    week: int = Field(..., description="Número da semana/etapa no cronograma.")
    title: str = Field(..., description="Título do módulo da semana.")
    goal: str = Field(..., description="Meta clara a ser atingida nesta etapa.")
    topics: list[str] = Field(
        default_factory=list,
        description="Tópicos a estudar nesta etapa.",
    )
    contents: list[TrailContent] = Field(
        default_factory=list,
        description="Conteúdos recomendados para esta etapa.",
    )
    project: Optional[str] = Field(
        default="",
        description="Pequeno projeto/exercício prático sugerido para a etapa.",
    )


class FinalProject(BaseModel):
    title: str = Field(..., description="Título do projeto final da trilha.")
    description: str = Field(..., description="Descrição do projeto prático final.")


class PracticalProject(BaseModel):
    title: str = Field(..., description="Nome do projeto prático.")
    description: str = Field(..., description="O que é o projeto, em 1-2 frases.")
    difficulty: str = Field(
        ...,
        description="Dificuldade: iniciante, intermediário ou avançado.",
    )
    technologies: list[str] = Field(
        default_factory=list,
        description="Tecnologias usadas no projeto.",
    )
    objective: str = Field(
        ...,
        description="O que o aluno vai praticar/aprender construindo este projeto.",
    )
    requirements: list[str] = Field(
        default_factory=list,
        description="Funcionalidades/requisitos que o projeto deve ter.",
    )
    steps: list[str] = Field(
        default_factory=list,
        description="Passo a passo de como construir o projeto, em ordem.",
    )
    deliverables: list[str] = Field(
        default_factory=list,
        description="Critérios de pronto: o que deve estar entregue ao final.",
    )
    bonus: list[str] = Field(
        default_factory=list,
        description="Desafios extras opcionais para ir além.",
    )


class GeneratedTrail(BaseModel):
    title: str
    description: str
    level: str
    study_time: str
    technologies: list[str]
    total_weeks: int = Field(..., description="Duração total estimada em semanas.")
    modules: list[TrailModule]
    projects: list[PracticalProject] = Field(
        ...,
        description="2 a 4 projetos práticos detalhados, de dificuldade crescente.",
        min_length=2,
    )
    final_project: FinalProject


class GenerateTrailResponse(BaseModel):
    generated_by: str = Field(
        ...,
        description="Origem da geração: 'ai' (Gemini) ou 'fallback' (modo demonstração).",
    )
    trail: GeneratedTrail




class OnboardingRequest(BaseModel):
    level: Optional[str] = None
    goal: Optional[str] = None
    areas: list[str] = Field(default_factory=list)
    technologies: list[str] = Field(default_factory=list)
    study_time: Optional[str] = None
    learning_style: Optional[str] = None
    extra_context: Optional[str] = ""


class ProfileSyncRequest(BaseModel):
    display_name: Optional[str] = None