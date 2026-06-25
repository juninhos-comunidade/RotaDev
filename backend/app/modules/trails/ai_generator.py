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


SYSTEM_INSTRUCTION = """
Você é um mentor sênior de carreira e programação da plataforma RotaDev.
Sua missão é criar um PLANO DE ESTUDOS PERSONALIZADO, prático e realista,
que leve o estudante do seu nível atual até o objetivo profissional dele.

REGRAS OBRIGATÓRIAS:
1. OBJETIVO COMO NORTE: o plano inteiro deve apontar para o objetivo do
   estudante. Cada módulo deve fazer sentido dentro dessa jornada.
2. NÍVEL CORRETO: respeite o nível declarado. Não pule fundamentos para
   iniciantes; não repita o básico para intermediários/avançados.
3. DURAÇÃO COERENTE: calcule o número de semanas com base no tempo
   disponível por semana e na complexidade do objetivo. Seja realista:
   - menos de 5h/semana → planos mais longos e com menos conteúdo por semana
   - mais de 10h/semana → planos mais densos e com entregáveis maiores
4. TECNOLOGIAS EM FOCO: priorize as tecnologias escolhidas pelo estudante.
   Inclua complementos apenas quando forem pré-requisitos reais.
5. PROJETOS PRÁTICOS DETALHADOS: gere de 2 a 4 projetos (campo 'projects')
   de dificuldade crescente. Cada projeto deve ser concreto e acionável:
   - descreva exatamente o que será construído
   - passo a passo claro e ordenado
   - entregáveis mensuráveis (critérios de pronto)
   - desafios extras opcionais
   NÃO seja genérico. "Crie um CRUD" sem contexto não é aceitável.
6. PROJETO FINAL: deve ser a peça principal do portfólio do estudante,
   conectando diretamente ao objetivo profissional declarado.
7. CONTEÚDOS: prefira recursos amplamente reconhecidos (MDN, docs oficiais,
   freeCodeCamp, Alura, Rocketseat, CS50, The Odin Project, etc.).
   NUNCA invente URLs. Se não tiver certeza do link exato, deixe url="".
   É preferível url="" a uma URL incorreta.
8. LINGUAGEM: escreva em português do Brasil, de forma direta, encorajadora
   e sem jargões desnecessários. Trate o estudante como parceiro de jornada.
"""



_GOAL_LABELS = {
    "first-job": "Conseguir o primeiro emprego como desenvolvedor",
    "freelancer": "Trabalhar como freelancer e atender clientes",
    "change-career": "Fazer transição de carreira para a área de tecnologia",
    "upgrade": "Evoluir de nível na carreira (promoção ou melhor vaga)",
    "personal-project": "Desenvolver um projeto pessoal ou startup própria",
    "academic": "Aprofundar conhecimento acadêmico em computação",
}

_LEVEL_LABELS = {
    "beginner": "Iniciante (nunca programou ou tem pouquíssima prática)",
    "basic": "Básico (conhece a sintaxe mas ainda não faz projetos sozinho)",
    "intermediate": "Intermediário (já faz projetos mas quer se aprofundar)",
    "advanced": "Avançado (experiência sólida, buscando especialização)",
}

_STUDY_TIME_LABELS = {
    "0-5h": "menos de 5 horas por semana (ritmo leve)",
    "5-10h": "entre 5 e 10 horas por semana (ritmo moderado)",
    "10-20h": "entre 10 e 20 horas por semana (ritmo intenso)",
    "20h+": "mais de 20 horas por semana (dedicação integral)",
}

_STYLE_LABELS = {
    "videos": "vídeos e aulas gravadas",
    "reading": "leitura de artigos e documentação",
    "practice": "prática direta com projetos e exercícios",
    "mixed": "combinação de vídeos, leitura e prática",
}


def _build_prompt(request: TrailRequest) -> str:
    technologies = ", ".join(request.technologies) if request.technologies else "não informado"
    extra = request.extra_context.strip() if request.extra_context else "nenhum"

    goal = _GOAL_LABELS.get(request.goal, request.goal)
    level = _LEVEL_LABELS.get(request.level, request.level)
    study_time = _STUDY_TIME_LABELS.get(request.study_time, request.study_time)
    learning_style = _STYLE_LABELS.get(request.learning_style, request.learning_style)

    return (
        "Crie um plano de estudos personalizado para o seguinte estudante:\n\n"
        f"OBJETIVO PROFISSIONAL: {goal}\n"
        f"NÍVEL ATUAL: {level}\n"
        f"TECNOLOGIAS DE INTERESSE: {technologies}\n"
        f"TEMPO DISPONÍVEL POR SEMANA: {study_time}\n"
        f"ESTILO DE APRENDIZADO: {learning_style}\n"
        f"CONTEXTO ADICIONAL: {extra}\n\n"
        "INSTRUÇÕES:\n"
        "- O plano deve ser totalmente focado em levar este estudante ao objetivo profissional acima.\n"
        "- Calibre o número de semanas e a densidade de cada módulo com base no tempo disponível.\n"
        "- Projetos práticos devem ser concretos e diretamente ligados às tecnologias escolhidas.\n"
        "- NUNCA invente URLs. Deixe url=\"\" se não tiver certeza do link exato.\n"
        "- Responda exclusivamente no formato JSON definido pelo schema."
    )



_TRANSIENT_MARKERS = ("503", "UNAVAILABLE", "429", "RESOURCE_EXHAUSTED", "overloaded", "high demand")

_MAX_ATTEMPTS = 3
_RETRY_DELAY_SECONDS = 2


def _is_transient_error(error: Exception) -> bool:
    message = str(error)
    return any(marker in message for marker in _TRANSIENT_MARKERS)


def _generate_with_gemini(request: TrailRequest, api_key: str, model: str) -> GeneratedTrail:

    from google import genai
    from google.genai import types

    client = genai.Client(api_key=api_key)

    config = types.GenerateContentConfig(
        system_instruction=SYSTEM_INSTRUCTION,
        response_mime_type="application/json",
        response_schema=GeneratedTrail,
        temperature=0.7,
    )

    last_error = None

    for attempt in range(1, _MAX_ATTEMPTS + 1):
        try:
            response = client.models.generate_content(
                model=model,
                contents=_build_prompt(request),
                config=config,
            )


            if getattr(response, "parsed", None) is not None:
                return response.parsed


            data = json.loads(response.text)
            return GeneratedTrail(**data)
        except Exception as error:
            last_error = error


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
        except Exception as error:
            print(f"[ai_generator] Falha ao gerar com Gemini, usando fallback: {error}")

    trail = _build_fallback_trail(request)
    return GenerateTrailResponse(generated_by="fallback", trail=trail)