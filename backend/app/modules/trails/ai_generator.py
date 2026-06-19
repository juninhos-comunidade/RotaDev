import os
import json
import time

from app.modules.trails.schemas import (
    TrailRequest,
    GeneratedTrail,
    GenerateTrailResponse,
    TrailModule,
    TrailContent,
    FinalProject,
    PracticalProject,
)


SYSTEM_INSTRUCTION = (
    "Você é um mentor sênior de programação da plataforma RotaDev. "
    "Sua função é analisar o perfil de um estudante (objetivo, nível, tecnologias, "
    "tempo disponível e estilo de aprendizado) e montar um PLANO DE ESTUDOS PRÁTICO e "
    "personalizado, organizado em um cronograma semana a semana. "
    "Regras: "
    "1) A quantidade de semanas deve ser coerente com o tempo disponível por semana e o nível. "
    "2) Cada semana precisa ter uma META clara, tópicos objetivos, conteúdos recomendados "
    "(vídeo, artigo, documentacao, curso ou pratica) e, sempre que fizer sentido, um pequeno "
    "projeto prático. "
    "3) Comece pelo nível certo: não pule fundamentos se o usuário for iniciante. "
    "4) Priorize as tecnologias escolhidas pelo usuário. "
    "5) Inclua um projeto final que conecte tudo ao objetivo do usuário. "
    "6) Gere de 2 a 4 PROJETOS PRÁTICOS detalhados (campo 'projects'), de dificuldade "
    "crescente. Cada projeto deve ser acionável e conter: objetivo (o que se aprende), "
    "requisitos/funcionalidades, um PASSO A PASSO claro de como construir (na ordem), "
    "entregáveis (critérios de pronto) e desafios extras opcionais. Não seja genérico: "
    "descreva o que construir e como. "
    "7) Escreva em português do Brasil, de forma direta e motivadora. "
    "8) Em 'url', só coloque um link se tiver alta confiança; caso contrário, deixe vazio."
)


def _build_prompt(request: TrailRequest) -> str:
    technologies = ", ".join(request.technologies) if request.technologies else "não informado"
    extra = request.extra_context.strip() if request.extra_context else "nenhum"

    return (
        "Monte um plano de estudos personalizado para este estudante:\n\n"
        f"- Objetivo principal: {request.goal}\n"
        f"- Nível atual: {request.level}\n"
        f"- Tecnologias/interesses: {technologies}\n"
        f"- Tempo de estudo por semana: {request.study_time}\n"
        f"- Estilo de aprendizado preferido: {request.learning_style}\n"
        f"- Contexto extra do usuário: {extra}\n\n"
        "Gere a trilha completa seguindo o schema solicitado."
    )


# Erros temporários do Gemini que valem uma nova tentativa antes de desistir.
_TRANSIENT_MARKERS = ("503", "UNAVAILABLE", "429", "RESOURCE_EXHAUSTED", "overloaded", "high demand")

_MAX_ATTEMPTS = 3
_RETRY_DELAY_SECONDS = 2


def _is_transient_error(error: Exception) -> bool:
    message = str(error)
    return any(marker in message for marker in _TRANSIENT_MARKERS)


def _generate_with_gemini(request: TrailRequest, api_key: str, model: str) -> GeneratedTrail:
    # Import local para não exigir a lib quando o backend roda só em modo fallback.
    from google import genai
    from google.genai import types

    client = genai.Client(api_key=api_key)

    config = types.GenerateContentConfig(
        system_instruction=SYSTEM_INSTRUCTION,
        response_mime_type="application/json",
        response_schema=GeneratedTrail,
        temperature=0.8,
    )

    last_error = None

    for attempt in range(1, _MAX_ATTEMPTS + 1):
        try:
            response = client.models.generate_content(
                model=model,
                contents=_build_prompt(request),
                config=config,
            )

            # O SDK já valida e devolve o objeto Pydantic quando há response_schema.
            if getattr(response, "parsed", None) is not None:
                return response.parsed

            # Fallback de parsing manual, caso 'parsed' não venha preenchido.
            data = json.loads(response.text)
            return GeneratedTrail(**data)
        except Exception as error:  # noqa: BLE001
            last_error = error

            # Só faz sentido tentar de novo se o erro for temporário (sobrecarga/limite).
            if attempt < _MAX_ATTEMPTS and _is_transient_error(error):
                print(
                    f"[ai_generator] Gemini indisponível (tentativa {attempt}/{_MAX_ATTEMPTS}), "
                    f"tentando novamente em {_RETRY_DELAY_SECONDS}s: {error}"
                )
                time.sleep(_RETRY_DELAY_SECONDS)
                continue

            raise

    raise last_error


def _build_fallback_trail(request: TrailRequest) -> GeneratedTrail:
    """Plano determinístico usado quando não há chave de API ou a IA falha."""
    techs = request.technologies or ["Lógica de programação"]
    main_tech = techs[0]

    modules = [
        TrailModule(
            week=1,
            title=f"Fundamentos de {main_tech}",
            goal=f"Entender os conceitos essenciais de {main_tech} e preparar o ambiente.",
            topics=[
                f"Conceitos básicos de {main_tech}",
                "Configuração de ambiente e ferramentas",
                "Primeiros exercícios guiados",
            ],
            contents=[
                TrailContent(title=f"Documentação oficial de {main_tech}", type="documentacao", url=""),
                TrailContent(title=f"Curso introdutório de {main_tech}", type="curso", url=""),
            ],
            project="Criar um primeiro exemplo simples aplicando o que aprendeu.",
        ),
        TrailModule(
            week=2,
            title="Prática guiada",
            goal=f"Ganhar fluência resolvendo exercícios com {', '.join(techs[:3])}.",
            topics=[
                "Exercícios práticos do dia a dia",
                "Boas práticas e organização de código",
            ],
            contents=[
                TrailContent(title="Lista de exercícios práticos", type="pratica", url=""),
            ],
            project="Resolver um conjunto de desafios e versionar no GitHub.",
        ),
        TrailModule(
            week=3,
            title="Projeto aplicado",
            goal="Construir um projeto real conectado ao seu objetivo.",
            topics=[
                "Planejamento do projeto",
                "Implementação passo a passo",
            ],
            contents=[
                TrailContent(title="Guia de estrutura de projetos", type="artigo", url=""),
            ],
            project="Desenvolver um mini-projeto funcional do zero.",
        ),
        TrailModule(
            week=4,
            title="Refino e portfólio",
            goal="Polir o projeto, documentar e preparar para o portfólio.",
            topics=[
                "Documentação no GitHub (README)",
                "Deploy e apresentação do projeto",
            ],
            contents=[
                TrailContent(title="Como escrever um bom README", type="artigo", url=""),
            ],
            project="Publicar o projeto e escrever um README completo.",
        ),
    ]

    return GeneratedTrail(
        title=f"Trilha personalizada de {main_tech}",
        description=(
            "Plano de estudos prático criado a partir do seu objetivo, nível, "
            "tecnologias escolhidas e tempo disponível de estudo."
        ),
        level=request.level,
        study_time=request.study_time,
        technologies=techs,
        total_weeks=len(modules),
        modules=modules,
        projects=[
            PracticalProject(
                title=f"Projeto guiado de {main_tech}",
                description=f"Uma aplicação simples para praticar os fundamentos de {main_tech}.",
                difficulty="iniciante",
                technologies=techs[:3],
                objective=f"Fixar os conceitos básicos de {main_tech} construindo algo do zero.",
                requirements=[
                    "Estrutura inicial do projeto criada e versionada no Git",
                    "Funcionalidade principal implementada",
                    "Código organizado em arquivos/funções",
                ],
                steps=[
                    "Planeje o que o projeto vai fazer e liste as funcionalidades.",
                    "Configure o ambiente e crie a estrutura de pastas.",
                    "Implemente a funcionalidade principal passo a passo.",
                    "Teste manualmente e corrija os erros encontrados.",
                    "Suba o código para o GitHub com um README explicando o projeto.",
                ],
                deliverables=[
                    "Repositório no GitHub com o código",
                    "README com descrição e instruções de uso",
                ],
                bonus=[
                    "Adicione uma funcionalidade extra à sua escolha",
                    "Publique o projeto online (deploy)",
                ],
            ),
            PracticalProject(
                title=f"Projeto de portfólio com {main_tech}",
                description=f"Um projeto mais completo com {main_tech} para mostrar no portfólio.",
                difficulty="intermediário",
                technologies=techs[:3],
                objective=f"Integrar vários conceitos de {main_tech} em uma aplicação real.",
                requirements=[
                    "Mais de uma tela ou funcionalidade",
                    "Tratamento de erros e estados de carregamento",
                    "Layout responsivo",
                ],
                steps=[
                    "Defina o escopo e desenhe as telas/funcionalidades.",
                    "Implemente a estrutura e a navegação principal.",
                    "Implemente as funcionalidades uma a uma, testando cada parte.",
                    "Refine o layout e trate os casos de erro.",
                    "Faça o deploy e documente no README com prints.",
                ],
                deliverables=[
                    "Aplicação publicada (deploy) e acessível por link",
                    "README completo com descrição, tecnologias e prints",
                ],
                bonus=[
                    "Escreva alguns testes automatizados",
                    "Adicione autenticação de usuário",
                ],
            ),
        ],
        final_project=FinalProject(
            title=f"Projeto final de {main_tech}",
            description=(
                "Construa uma aplicação completa que reúna tudo o que você aprendeu "
                "na trilha e sirva como peça principal do seu portfólio."
            ),
        ),
    )


def generate_trail(request: TrailRequest) -> GenerateTrailResponse:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    model = os.getenv("GEMINI_MODEL", "gemini-2.5-flash").strip()

    if api_key:
        try:
            trail = _generate_with_gemini(request, api_key, model)
            return GenerateTrailResponse(generated_by="ai", trail=trail)
        except Exception as error:  # noqa: BLE001 - cair no fallback é intencional
            print(f"[ai_generator] Falha ao gerar com Gemini, usando fallback: {error}")

    trail = _build_fallback_trail(request)
    return GenerateTrailResponse(generated_by="fallback", trail=trail)
