import { useMemo, useState } from "react";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { loadTrail } from "../../services/trailStorage.js";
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
} from "./DashboardPage.js";

// Converte a trilha gerada pela IA (salva no onboarding/nova trilha) para o
// formato que o Dashboard exibe. Retorna null se não houver trilha salva.
function mapStoredTrail(stored) {
  const trail = stored?.trail;

  if (!trail || !Array.isArray(trail.modules)) {
    return null;
  }

  return {
    id: "generated-trail",
    title: trail.title,
    description: trail.description,
    estimatedTime: `${trail.total_weeks} semanas`,
    level: trail.level,
    technologies: trail.technologies || [],
    projects: trail.projects || [],
    finalProject: trail.final_project || null,
    steps: trail.modules.map((module) => ({
      id: module.week,
      title: `Semana ${module.week} · ${module.title}`,
      meta: module.goal,
      completed: false,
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
  const { user: authUser } = useAuth();

  const user = useMemo(() => {
    const displayName =
      authUser?.displayName || authUser?.email?.split("@")[0] || "Dev";

    return {
      name: displayName,
      email: authUser?.email || "",
      avatar: displayName.charAt(0).toUpperCase(),
    };
  }, [authUser]);

  // Carrega a trilha gerada pela IA (se houver) uma única vez ao montar a página.
  const storedTrail = useMemo(() => mapStoredTrail(loadTrail()), []);

  const [trail, setTrail] = useState(storedTrail || defaultTrail);
  const [toast, setToast] = useState("");
  const [activeTab, setActiveTab] = useState("trilha");

  const interests = useMemo(() => {
    return storedTrail?.technologies?.length
      ? storedTrail.technologies
      : defaultInterests;
  }, [storedTrail]);

  const projects = useMemo(() => {
    return storedTrail?.projects?.length ? storedTrail.projects : defaultProjects;
  }, [storedTrail]);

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

  function handleCompleteStep(stepId) {
    const selectedStep = trail.steps.find((step) => step.id === stepId);

    if (!selectedStep || selectedStep.completed) return;

    const updatedSteps = trail.steps.map((step) => {
      if (step.id === stepId) {
        return {
          ...step,
          completed: true,
        };
      }

      return step;
    });

    const newCompletedCount = updatedSteps.filter((step) => step.completed).length;
    const newProgress = Math.round((newCompletedCount / updatedSteps.length) * 100);

    setTrail((prevState) => ({
      ...prevState,
      steps: updatedSteps,
    }));

    if (newCompletedCount === 1) {
      setToast("🎉 Badge desbloqueada: Primeiro Passo");
      return;
    }

    if (newCompletedCount === 5) {
      setToast("🔥 Badge desbloqueada: Dev Constante");
      return;
    }

    if (newProgress === 100) {
      setToast("🏆 Badge desbloqueada: Rota Finalizada");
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

              <NavItem to="/trilhas/nova">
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
                <PrimaryLink to="/trilhas/nova">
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
                          {step.completed ? "✓" : step.id}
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
                  <QuickAction to="/trilhas/nova">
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