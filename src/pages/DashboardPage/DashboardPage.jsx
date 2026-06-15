import { useMemo, useState } from "react";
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
  ProjectCard,
  ProjectTop,
  ProjectTitle,
  ProjectText,
  QuickActions,
  QuickAction,
  Toast,
  EmptyText,
} from "./DashboardPage.js";

const user = {
  name: "Queiroz",
  email: "queiroz@email.com",
  avatar: "Q",
};

const initialTrail = {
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

const interests = [
  "React",
  "JavaScript",
  "CSS",
  "GitHub",
  "Front-end",
  "Projetos práticos",
];

const projects = [
  {
    title: "Dashboard de estudos",
    text: "Crie uma tela com cards, progresso e lista de tarefas concluídas.",
  },
  {
    title: "Página de login com React",
    text: "Monte autenticação visual com validação de campos e estados.",
  },
];

export default function DashboardPage() {
  const [trail, setTrail] = useState(initialTrail);
  const [toast, setToast] = useState("");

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

                  <SecondaryLink to="/trilhas/nova">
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
                        {step.completed ? "Concluída" : "Marcar como concluída"}
                      </StepButton>
                    </StepItem>
                  ))}
                </StepsList>
              </TrailCard>

              <InfoCard>
                <SectionHeader>
                  <SectionTitle>Projetos práticos sugeridos</SectionTitle>

                  <SectionDescription>
                    Projetos relacionados à sua trilha para transformar estudo
                    em portfólio.
                  </SectionDescription>
                </SectionHeader>

                {projects.map((project) => (
                  <ProjectCard key={project.title}>
                    <ProjectTop>
                      <span>Projeto</span>
                    </ProjectTop>

                    <ProjectTitle>{project.title}</ProjectTitle>

                    <ProjectText>{project.text}</ProjectText>
                  </ProjectCard>
                ))}
              </InfoCard>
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