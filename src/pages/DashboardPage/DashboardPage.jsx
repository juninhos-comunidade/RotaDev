import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { getMyTrail, completeModule, getAllTrails, activateTrail, getUserInterests } from "../../services/api.js";
import {
  Container,
  Layout,
  Sidebar,
  Logo,
  Nav,
  NavItem,
  SidebarFooter,
  UserMiniCard,
  Avatar,
  UserInfo,
  LogoutButton,
  Main,
  Topbar,
  TopbarContent,
  PageLabel,
  TopbarActions,
  IconButton,
  WelcomeCard,
  WelcomeContent,
  Badge,
  Title,
  Subtitle,
  HeroActions,
  PrimaryLink,
  SecondaryLink,
  StatsGrid,
  StatCard,
  StatValue,
  StatLabel,
  DashboardGrid,
  MainColumn,
  SideColumn,
  SectionHeader,
  SectionTitle,
  SectionDescription,
  TrailCard,
  TrailHeader,
  TrailInfo,
  TrailTitle,
  TrailDescription,
  ProgressBox,
  ProgressTop,
  ProgressBar,
  ProgressFill,
  StepsList,
  StepItem,
  StepStatus,
  StepContent,
  StepTitle,
  StepMeta,
  StepButton,
  InfoCard,
  InterestList,
  InterestTag,
  BadgeGrid,
  BadgeItem,
  BadgeIcon,
  BadgeContent,
  BadgeTitle,
  BadgeText,
  Tabs,
  TabButton,
  ProjectsWrapper,
  ProjectDetailCard,
  ProjectDetailTop,
  ProjectDetailTitle,
  DifficultyBadge,
  ProjectDesc,
  TechRow,
  TechChip,
  ProjectBlock,
  BlockLabel,
  BulletList,
  Bullet,
  StepList,
  BonusBlock,
  QuickActions,
  QuickAction,
  Toast,
  EmptyText,
  TrailListContainer,
  TrailSelectorCard,
  TrailSelectorTitle,
  TrailSelectorStatus,
  TrailSelectorMeta,
} from "./DashboardPage.js";



function mapBackendTrail(trail) {
  if (!trail || !Array.isArray(trail.modules)) {
    return null;
  }

  return {
    id: trail.id,
    title: trail.title,
    description: trail.description,
    estimatedTime: `${trail.total_weeks} semanas`,
    level: trail.level,
    technologies: trail.technologies || [],
    projects: trail.projects || [],
    finalProject: trail.final_project || null,
    steps: trail.modules.map((module) => ({
      id: module.id, 
      label: module.week, 
      title: `Semana ${module.week} · ${module.title}`,
      meta: module.goal,
      completed: module.completed,
    })),
  };
}

const defaultTrail = {
  id: "trail-react-frontend",
  title: "Trilha Front-end com React",
  description:
    "Uma rota prática para fortalecer fundamentos, criar interfaces modernas e montar projetos para portfólio.",
  estimatedTime: "6 semanas",
  level: "Iniciante/Básico",
  steps: [
    {
      id: 1,
      title: "Fundamentos de HTML e CSS",
      meta: "Base visual e estrutura das páginas",
      completed: true,
    },
    {
      id: 2,
      title: "JavaScript essencial",
      meta: "Lógica, funções, arrays, objetos e eventos",
      completed: true,
    },
    {
      id: 3,
      title: "React do zero",
      meta: "Componentes, props, estado e renderização",
      completed: false,
    },
    {
      id: 4,
      title: "Rotas e navegação",
      meta: "React Router, páginas e fluxo da aplicação",
      completed: false,
    },
    {
      id: 5,
      title: "Projeto prático final",
      meta: "Criação de uma aplicação completa para portfólio",
      completed: false,
    },
  ],
};

const defaultInterests = [
  "React",
  "JavaScript",
  "CSS",
  "GitHub",
  "Front-end",
  "Projetos práticos",
];

const defaultProjects = [
  {
    title: "Dashboard de estudos",
    description:
      "Uma tela com cards, barra de progresso e lista de tarefas concluídas.",
    difficulty: "iniciante",
    technologies: ["HTML", "CSS", "JavaScript"],
    objective:
      "Praticar layout com cards, manipulação do DOM e estado simples na tela.",
    requirements: [
      "Cards de estatísticas (etapas, progresso, badges)",
      "Lista de tarefas com marcar como concluída",
      "Barra de progresso que atualiza conforme conclui tarefas",
    ],
    steps: [
      "Crie a estrutura HTML com as seções (cards, lista, progresso).",
      "Estilize com CSS usando flexbox/grid para os cards.",
      "Implemente a marcação de tarefas concluídas com JavaScript.",
      "Atualize a barra de progresso ao concluir cada tarefa.",
      "Suba no GitHub com um README explicando o projeto.",
    ],
    deliverables: [
      "Repositório no GitHub com o código",
      "README com descrição e print da tela",
    ],
    bonus: ["Salvar as tarefas no localStorage", "Adicionar tema claro/escuro"],
  },
  {
    title: "Página de login com validação",
    description:
      "Tela de autenticação com validação de campos e estados de erro/sucesso.",
    difficulty: "iniciante",
    technologies: ["React", "CSS"],
    objective:
      "Praticar formulários controlados, validação e feedback visual ao usuário.",
    requirements: [
      "Campos de e-mail e senha com validação",
      "Mensagens de erro por campo",
      "Botão desabilitado enquanto o formulário é inválido",
    ],
    steps: [
      "Crie o componente do formulário com estado controlado.",
      "Implemente a validação de e-mail e senha.",
      "Exiba mensagens de erro abaixo de cada campo.",
      "Adicione estado de carregando ao enviar.",
      "Versione no GitHub com README.",
    ],
    deliverables: [
      "Componente de login funcional",
      "Validações cobrindo os casos principais",
    ],
    bonus: ["Mostrar/ocultar senha", "Integrar com uma API de autenticação"],
  },
];

export default function DashboardPage() {
  const { user: authUser, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  const user = useMemo(() => {
    const displayName =
      authUser?.user_metadata?.display_name ||
      authUser?.user_metadata?.full_name ||
      authUser?.email?.split("@")[0] ||
      "Dev";

    return {
      name: displayName,
      email: authUser?.email || "",
      avatar: displayName.charAt(0).toUpperCase(),
    };
  }, [authUser]);

  const [trail, setTrail] = useState(defaultTrail);
  const [interests, setInterests] = useState(defaultInterests);
  const [projects, setProjects] = useState(defaultProjects);
  const [hasServerTrail, setHasServerTrail] = useState(false);
  const [toast, setToast] = useState("");
  const [activeTab, setActiveTab] = useState("trilha");
  const [userTrails, setUserTrails] = useState([]);
  const [loadingTrails, setLoadingTrails] = useState(true);

  async function loadTrailData() {
    try {
      const data = await getMyTrail();
      const mapped = mapBackendTrail(data.trail);

      let currentTechs = defaultInterests;
      if (mapped) {
        setTrail(mapped);
        currentTechs = mapped.technologies?.length ? mapped.technologies : defaultInterests;
        setProjects(mapped.projects?.length ? mapped.projects : defaultProjects);
        setHasServerTrail(true);
      } else {
        setTrail(defaultTrail);
        setInterests(defaultInterests);
        setProjects(defaultProjects);
        setHasServerTrail(false);
      }

      
      try {
        const interestsData = await getUserInterests();
        if (interestsData.interesses && interestsData.interesses.length > 0) {
          setInterests(interestsData.interesses.map((i) => i.tecnologia));
        } else {
          setInterests(currentTechs);
        }
      } catch (err) {
        console.error("Falha ao carregar interesses do banco:", err);
        setInterests(currentTechs);
      }
    } catch (error) {
      console.error("Falha ao carregar a trilha:", error);
    }
  }

  async function loadAllTrails() {
    try {
      setLoadingTrails(true);
      const data = await getAllTrails();
      setUserTrails(data.trails || []);
    } catch (error) {
      console.error("Falha ao carregar lista de trilhas:", error);
    } finally {
      setLoadingTrails(false);
    }
  }

  useEffect(() => {
    loadTrailData();
    loadAllTrails();
  }, []);

  async function handleSelectTrail(trailId) {
    try {
      setToast("Carregando trilha selecionada...");
      await activateTrail(trailId);
      await loadTrailData();
      await loadAllTrails();
      setToast("Trilha ativada com sucesso!");
    } catch (error) {
      console.error("Falha ao ativar a trilha:", error);
      setToast("Não foi possível mudar de trilha. Tente novamente.");
    }
  }

  const completedSteps = useMemo(() => {
    return trail.steps.filter((step) => step.completed).length;
  }, [trail.steps]);

  const progress = useMemo(() => {
    return Math.round((completedSteps / trail.steps.length) * 100);
  }, [completedSteps, trail.steps.length]);

  const nextStep = useMemo(() => {
    return trail.steps.find((step) => !step.completed);
  }, [trail.steps]);

  const badges = useMemo(() => {
    return [
      {
        id: "first-route",
        icon: "🧭",
        title: "Primeira Rota",
        text: "Você gerou sua primeira trilha.",
        earned: true,
      },
      {
        id: "first-step",
        icon: "🌱",
        title: "Primeiro Passo",
        text: "Você concluiu sua primeira etapa.",
        earned: completedSteps >= 1,
      },
      {
        id: "consistent-dev",
        icon: "🔥",
        title: "Dev Constante",
        text: "Conclua 5 etapas para desbloquear.",
        earned: completedSteps >= 5,
      },
      {
        id: "finished-route",
        icon: "🏆",
        title: "Rota Finalizada",
        text: "Finalize 100% da trilha.",
        earned: progress === 100,
      },
    ];
  }, [completedSteps, progress]);

  function toastForBadges(newBadges) {
    const codes = (newBadges || []).map((badge) => badge.code);

    if (codes.includes("trail_completed")) {
      return "🏆 Badge desbloqueada: Rota Finalizada";
    }
    if (codes.includes("five_steps")) {
      return "🔥 Badge desbloqueada: Dev Constante";
    }
    if (codes.includes("first_step")) {
      return "🎉 Badge desbloqueada: Primeiro Passo";
    }
    return "Etapa concluída com sucesso!";
  }

  async function handleCompleteStep(stepId) {
    const selectedStep = trail.steps.find((step) => step.id === stepId);

    if (!selectedStep || selectedStep.completed) return;

    
    const previousSteps = trail.steps;

    
    const optimisticSteps = trail.steps.map((step) =>
      step.id === stepId ? { ...step, completed: true } : step,
    );
    setTrail((prevState) => ({ ...prevState, steps: optimisticSteps }));

    
    if (hasServerTrail) {
      try {
        const result = await completeModule(stepId);
        const mapped = mapBackendTrail(result.trail);

        if (mapped) {
          setTrail(mapped);
        }

        setToast(toastForBadges(result.new_badges));
      } catch (error) {
        console.error(error);
        
        setTrail((prevState) => ({ ...prevState, steps: previousSteps }));
        setToast("Não foi possível concluir a etapa. Tente novamente.");
      }
      return;
    }

    
    setToast("Etapa concluída com sucesso!");
  }

  return (
    <Container>
      {toast && (
        <Toast>
          <span>{toast}</span>
          <button type="button" onClick={() => setToast("")}>
            Fechar
          </button>
        </Toast>
      )}

      <Layout>
        <Sidebar>
          <div>
            <Logo to="/dashboard">RotaDev</Logo>

            <Nav>
              <NavItem to="/dashboard" $active>
                Dashboard
              </NavItem>

              <NavItem to="/new-trail">
                Nova trilha
              </NavItem>

              <NavItem to="/interesses">
                Interesses
              </NavItem>

              <NavItem to="/badges">
                Badges
              </NavItem>

              <NavItem to="/perfil">
                Perfil
              </NavItem>
            </Nav>
          </div>

          <SidebarFooter>
            <UserMiniCard>
              <Avatar>{user.avatar}</Avatar>

              <UserInfo>
                <strong>{user.name}</strong>
                <span>{user.email}</span>
              </UserInfo>
            </UserMiniCard>

            <LogoutButton type="button" onClick={handleLogout}>
              ⏻ Sair
            </LogoutButton>
          </SidebarFooter>
        </Sidebar>

        <Main>
          <Topbar>
            <TopbarContent>
              <PageLabel>Dashboard</PageLabel>

              <h2>Seu centro de evolução</h2>
            </TopbarContent>

            <TopbarActions>
              <IconButton type="button">🔔</IconButton>
              <IconButton type="button">⚙️</IconButton>
            </TopbarActions>
          </Topbar>

          <SectionHeader style={{ marginBottom: "16px" }}>
            <SectionTitle>Suas trilhas de estudo</SectionTitle>
            <SectionDescription>
              Selecione uma trilha abaixo para carregar seu progresso e detalhes no dashboard.
            </SectionDescription>
          </SectionHeader>

          <TrailListContainer>
            {userTrails.length > 0 ? (
              userTrails.map((t) => (
                <TrailSelectorCard
                  key={t.id}
                  type="button"
                  $active={t.is_active || (hasServerTrail && t.id === trail.id)}
                  onClick={() => handleSelectTrail(t.id)}
                >
                  <TrailSelectorStatus $active={t.is_active || (hasServerTrail && t.id === trail.id)}>
                    {t.is_active || (hasServerTrail && t.id === trail.id) ? "🎯 Ativa" : "Visualizar"}
                  </TrailSelectorStatus>
                  <TrailSelectorTitle>
                    {t.title}
                  </TrailSelectorTitle>
                  <TrailSelectorMeta>
                    Criada em: {t.created_at ? new Date(t.created_at).toLocaleDateString("pt-BR") : "Demo"}
                  </TrailSelectorMeta>
                </TrailSelectorCard>
              ))
            ) : (
              <TrailSelectorCard
                type="button"
                $active={true}
                onClick={() => {}}
              >
                <TrailSelectorStatus $active={true}>
                  🎯 Ativa (Demonstração)
                </TrailSelectorStatus>
                <TrailSelectorTitle>
                  {trail.title}
                </TrailSelectorTitle>
                <TrailSelectorMeta>
                  Modo de Demonstração
                </TrailSelectorMeta>
              </TrailSelectorCard>
            )}
          </TrailListContainer>

          <WelcomeCard>
            <WelcomeContent>
              <Badge>Trilha ativa</Badge>

              <Title>
                Olá, {user.name}. Pronto para avançar hoje?
              </Title>

              <Subtitle>
                Continue sua rota, acompanhe seu progresso e desbloqueie novas
                conquistas conforme conclui cada etapa.
              </Subtitle>

              <HeroActions>
                <PrimaryLink to="/new-trail">
                  Gerar nova trilha
                </PrimaryLink>

                <SecondaryLink to="/interesses">
                  Editar interesses
                </SecondaryLink>
              </HeroActions>
            </WelcomeContent>

            <ProgressBox>
              <ProgressTop>
                <span>Progresso atual</span>
                <strong>{progress}%</strong>
              </ProgressTop>

              <ProgressBar>
                <ProgressFill style={{ width: `${progress}%` }} />
              </ProgressBar>

              {nextStep ? (
                <p>
                  Próximo passo: <strong>{nextStep.title}</strong>
                </p>
              ) : (
                <p>
                  Trilha concluída. Você finalizou todos os passos.
                </p>
              )}
            </ProgressBox>
          </WelcomeCard>

          <StatsGrid>
            <StatCard>
              <StatValue>{completedSteps}/{trail.steps.length}</StatValue>
              <StatLabel>Etapas concluídas</StatLabel>
            </StatCard>

            <StatCard>
              <StatValue>{interests.length}</StatValue>
              <StatLabel>Interesses cadastrados</StatLabel>
            </StatCard>

            <StatCard>
              <StatValue>{badges.filter((badge) => badge.earned).length}</StatValue>
              <StatLabel>Badges desbloqueadas</StatLabel>
            </StatCard>

            <StatCard>
              <StatValue>{trail.estimatedTime}</StatValue>
              <StatLabel>Tempo estimado</StatLabel>
            </StatCard>
          </StatsGrid>

          <DashboardGrid>
            <MainColumn>
              <Tabs>
                <TabButton
                  type="button"
                  $active={activeTab === "trilha"}
                  onClick={() => setActiveTab("trilha")}
                >
                  Trilha
                </TabButton>

                <TabButton
                  type="button"
                  $active={activeTab === "projetos"}
                  onClick={() => setActiveTab("projetos")}
                >
                  Projetos práticos
                </TabButton>
              </Tabs>

              {activeTab === "trilha" && (
                <TrailCard>
                  <TrailHeader>
                    <TrailInfo>
                      <SectionHeader>
                        <SectionTitle>{trail.title}</SectionTitle>

                        <SectionDescription>
                          {trail.description}
                        </SectionDescription>
                      </SectionHeader>

                      <TrailDescription>
                        Nível: <strong>{trail.level}</strong> · Duração:{" "}
                        <strong>{trail.estimatedTime}</strong>
                      </TrailDescription>
                    </TrailInfo>

                    <SecondaryLink to="/new-trail">
                      Regenerar trilha
                    </SecondaryLink>
                  </TrailHeader>

                  <StepsList>
                    {trail.steps.map((step) => (
                      <StepItem key={step.id} $completed={step.completed}>
                        <StepStatus $completed={step.completed}>
                          {step.completed ? "✓" : (step.label ?? step.id)}
                        </StepStatus>

                        <StepContent>
                          <StepTitle>{step.title}</StepTitle>
                          <StepMeta>{step.meta}</StepMeta>
                        </StepContent>

                        <StepButton
                          type="button"
                          $completed={step.completed}
                          disabled={step.completed}
                          onClick={() => handleCompleteStep(step.id)}
                        >
                          {step.completed
                            ? "Concluída"
                            : "Marcar como concluída"}
                        </StepButton>
                      </StepItem>
                    ))}
                  </StepsList>
                </TrailCard>
              )}

              {activeTab === "projetos" && (
                <ProjectsWrapper>
                  {projects.map((project) => (
                    <ProjectDetailCard key={project.title}>
                      <ProjectDetailTop>
                        <ProjectDetailTitle>{project.title}</ProjectDetailTitle>

                        {project.difficulty && (
                          <DifficultyBadge>{project.difficulty}</DifficultyBadge>
                        )}
                      </ProjectDetailTop>

                      <ProjectDesc>{project.description}</ProjectDesc>

                      {project.technologies?.length > 0 && (
                        <TechRow>
                          {project.technologies.map((tech) => (
                            <TechChip key={tech}>{tech}</TechChip>
                          ))}
                        </TechRow>
                      )}

                      {project.objective && (
                        <ProjectBlock>
                          <BlockLabel>Objetivo</BlockLabel>
                          <ProjectDesc>{project.objective}</ProjectDesc>
                        </ProjectBlock>
                      )}

                      {project.requirements?.length > 0 && (
                        <ProjectBlock>
                          <BlockLabel>Requisitos</BlockLabel>
                          <BulletList>
                            {project.requirements.map((item) => (
                              <Bullet key={item}>{item}</Bullet>
                            ))}
                          </BulletList>
                        </ProjectBlock>
                      )}

                      {project.steps?.length > 0 && (
                        <ProjectBlock>
                          <BlockLabel>Como construir (passo a passo)</BlockLabel>
                          <StepList>
                            {project.steps.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </StepList>
                        </ProjectBlock>
                      )}

                      {project.deliverables?.length > 0 && (
                        <ProjectBlock>
                          <BlockLabel>Entregáveis (pronto quando...)</BlockLabel>
                          <BulletList>
                            {project.deliverables.map((item) => (
                              <Bullet key={item}>{item}</Bullet>
                            ))}
                          </BulletList>
                        </ProjectBlock>
                      )}

                      {project.bonus?.length > 0 && (
                        <BonusBlock>
                          <BlockLabel>Desafios extras</BlockLabel>
                          <BulletList>
                            {project.bonus.map((item) => (
                              <Bullet key={item}>{item}</Bullet>
                            ))}
                          </BulletList>
                        </BonusBlock>
                      )}
                    </ProjectDetailCard>
                  ))}
                </ProjectsWrapper>
              )}
            </MainColumn>

            <SideColumn>
              <InfoCard>
                <SectionHeader>
                  <SectionTitle>Meus interesses</SectionTitle>

                  <SectionDescription>
                    Tecnologias usadas para personalizar suas trilhas.
                  </SectionDescription>
                </SectionHeader>

                <InterestList>
                  {interests.map((interest) => (
                    <InterestTag key={interest}>{interest}</InterestTag>
                  ))}
                </InterestList>
              </InfoCard>

              <InfoCard>
                <SectionHeader>
                  <SectionTitle>Badges</SectionTitle>

                  <SectionDescription>
                    Suas conquistas conforme avança na plataforma.
                  </SectionDescription>
                </SectionHeader>

                <BadgeGrid>
                  {badges.map((badge) => (
                    <BadgeItem key={badge.id} $earned={badge.earned}>
                      <BadgeIcon>{badge.icon}</BadgeIcon>

                      <BadgeContent>
                        <BadgeTitle>{badge.title}</BadgeTitle>
                        <BadgeText>{badge.text}</BadgeText>
                      </BadgeContent>
                    </BadgeItem>
                  ))}
                </BadgeGrid>
              </InfoCard>

              <InfoCard>
                <SectionHeader>
                  <SectionTitle>Ações rápidas</SectionTitle>

                  <SectionDescription>
                    Continue sua jornada com poucos cliques.
                  </SectionDescription>
                </SectionHeader>

                <QuickActions>
                  <QuickAction to="/new-trail">
                    + Criar nova trilha
                  </QuickAction>

                  <QuickAction to="/interesses">
                    Editar interesses
                  </QuickAction>

                  <QuickAction to="/badges">
                    Ver conquistas
                  </QuickAction>
                </QuickActions>

                {!nextStep && (
                  <EmptyText>
                    Você concluiu a trilha atual. Gere uma nova rota para
                    continuar evoluindo.
                  </EmptyText>
                )}
              </InfoCard>
            </SideColumn>
          </DashboardGrid>
        </Main>
      </Layout>
    </Container>
  );
}