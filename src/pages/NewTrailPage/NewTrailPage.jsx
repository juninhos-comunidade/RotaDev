import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { generateTrail } from "../../services/api.js";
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
  HeroCard,
  Badge,
  Title,
  Subtitle,
  FormGrid,
  FormColumn,
  SideColumn,
  SectionCard,
  SectionHeader,
  SectionTitle,
  SectionDescription,
  OptionsGrid,
  OptionButton,
  OptionIcon,
  OptionContent,
  OptionTitle,
  OptionDescription,
  TagsGrid,
  TagButton,
  TextArea,
  HelperText,
  ErrorMessage,
  Actions,
  SecondaryButton,
  GenerateButton,
  SummaryCard,
  SummaryTitle,
  SummaryList,
  SummaryItem,
  SummaryEmpty,
  LoadingCard,
  LoadingIcon,
  LoadingTitle,
  LoadingText,
  PreviewCard,
  PreviewHeader,
  PreviewTitle,
  PreviewText,
  PreviewMeta,
  ModulesList,
  ModuleItem,
  ModuleNumber,
  ModuleContent,
  ModuleTitle,
  GeneratedByTag,
  ModuleGoal,
  TopicList,
  TopicTag,
  ContentList,
  ContentItem,
  ModuleProject,
  FinalProjectCard,
  FinalProjectLabel,
  PreviewActions,
  PrimaryLink,
  SecondaryLink,
} from "./NewTrailPage.js";

const goals = [
  {
    value: "first-job",
    icon: "🧑‍💼",
    title: "Conseguir minha primeira vaga",
    description: "Trilha com foco em base, prática, portfólio e empregabilidade.",
  },
  {
    value: "portfolio",
    icon: "📁",
    title: "Criar projetos para portfólio",
    description: "Rota focada em construir projetos reais e apresentáveis.",
  },
  {
    value: "frontend",
    icon: "🎨",
    title: "Evoluir em Front-end",
    description: "Componentes, telas, responsividade, UX e aplicações modernas.",
  },
  {
    value: "backend",
    icon: "⚙️",
    title: "Evoluir em Back-end",
    description: "APIs, autenticação, banco de dados e regras de negócio.",
  },
  {
    value: "fullstack",
    icon: "🧩",
    title: "Virar Full Stack",
    description: "Do front ao back, criando aplicações completas.",
  },
  {
    value: "fundamentals",
    icon: "📚",
    title: "Reforçar fundamentos",
    description: "Lógica, estrutura, organização e boas práticas.",
  },
];

const levels = [
  {
    value: "beginner",
    icon: "🌱",
    title: "Iniciante",
    description: "Estou começando ou ainda dependo muito de tutoriais.",
  },
  {
    value: "basic",
    icon: "💻",
    title: "Básico",
    description: "Já conheço alguns conceitos, mas preciso de direção.",
  },
  {
    value: "intermediate",
    icon: "🚀",
    title: "Intermediário",
    description: "Já faço projetos e quero subir de nível.",
  },
];

const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "TypeScript",
  "Git/GitHub",
  "Banco de Dados",
  "APIs",
  "Firebase",
  "Styled Components",
  "UI/UX",
];

const studyTimes = [
  {
    value: "2h",
    icon: "⏱️",
    title: "Até 2h por semana",
    description: "Uma trilha mais leve e objetiva.",
  },
  {
    value: "5h",
    icon: "🕔",
    title: "3h a 5h por semana",
    description: "Ritmo equilibrado para evoluir com constância.",
  },
  {
    value: "10h",
    icon: "🔥",
    title: "6h a 10h por semana",
    description: "Uma rota mais intensa, com mais prática.",
  },
  {
    value: "more",
    icon: "⚡",
    title: "Mais de 10h por semana",
    description: "Trilha acelerada para quem quer avançar rápido.",
  },
];

const learningStyles = [
  {
    value: "projects",
    icon: "🛠️",
    title: "Projetos práticos",
    description: "Quero aprender construindo coisas reais.",
  },
  {
    value: "guided",
    icon: "🧭",
    title: "Passo a passo guiado",
    description: "Quero uma rota clara, sem ficar perdido.",
  },
  {
    value: "challenges",
    icon: "🏆",
    title: "Desafios",
    description: "Quero exercícios, metas e evolução por etapas.",
  },
  {
    value: "theory-practice",
    icon: "📘",
    title: "Teoria + prática",
    description: "Quero entender o conceito e depois aplicar.",
  },
];

export default function NewTrailPage() {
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

  const [formData, setFormData] = useState({
    goal: "",
    level: "",
    technologies: [],
    studyTime: "",
    learningStyle: "",
    extraContext: "",
  });

  const [errors, setErrors] = useState({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedTrail, setGeneratedTrail] = useState(null);
  const [generatedBy, setGeneratedBy] = useState(null);

  const canGenerate = useMemo(() => {
    return (
      formData.goal &&
      formData.level &&
      formData.technologies.length > 0 &&
      formData.studyTime &&
      formData.learningStyle
    );
  }, [formData]);

  function handleSingleSelect(field, value) {
    setFormData((prevState) => ({
      ...prevState,
      [field]: value,
    }));

    setErrors((prevState) => ({
      ...prevState,
      [field]: "",
      general: "",
    }));

    setGeneratedTrail(null);
  }

  function handleTechnologySelect(technology) {
    setFormData((prevState) => {
      const alreadySelected = prevState.technologies.includes(technology);

      return {
        ...prevState,
        technologies: alreadySelected
          ? prevState.technologies.filter((item) => item !== technology)
          : [...prevState.technologies, technology],
      };
    });

    setErrors((prevState) => ({
      ...prevState,
      technologies: "",
      general: "",
    }));

    setGeneratedTrail(null);
  }

  function handleTextChange(event) {
    setFormData((prevState) => ({
      ...prevState,
      extraContext: event.target.value,
    }));

    setGeneratedTrail(null);
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.goal) {
      newErrors.goal = "Escolha um objetivo para a IA criar sua trilha.";
    }

    if (!formData.level) {
      newErrors.level = "Selecione seu nível atual.";
    }

    if (formData.technologies.length === 0) {
      newErrors.technologies =
        "Escolha pelo menos uma tecnologia ou interesse.";
    }

    if (!formData.studyTime) {
      newErrors.studyTime = "Informe seu tempo disponível de estudo.";
    }

    if (!formData.learningStyle) {
      newErrors.learningStyle = "Escolha como você prefere aprender.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleGenerateTrail(event) {
    event.preventDefault();

    if (!validateForm()) return;

    try {
      setIsGenerating(true);
      setGeneratedTrail(null);
      setGeneratedBy(null);

      
      const response = await generateTrail(formData);

      
      setGeneratedTrail(response.trail);
      setGeneratedBy(response.generated_by);
    } catch (error) {
      console.error(error);

      setErrors({
        general:
          "Não foi possível gerar sua trilha agora. Verifique se o servidor está ativo e tente novamente.",
      });
    } finally {
      setIsGenerating(false);
    }
  }

  function handleReset() {
    setFormData({
      goal: "",
      level: "",
      technologies: [],
      studyTime: "",
      learningStyle: "",
      extraContext: "",
    });

    setErrors({});
    setGeneratedTrail(null);
    setGeneratedBy(null);
  }

  return (
    <Container>
      <Layout>
        <Sidebar>
          <div>
            <Logo to="/dashboard">RotaDev</Logo>

            <Nav>
              <NavItem to="/dashboard">Dashboard</NavItem>
              <NavItem to="/new-trail" $active>
                Nova trilha
              </NavItem>
              <NavItem to="/interesses">Interesses</NavItem>
              <NavItem to="/badges">Badges</NavItem>
              <NavItem to="/perfil">Perfil</NavItem>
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
              <PageLabel>Nova trilha</PageLabel>
              <h2>Crie uma rota personalizada</h2>
            </TopbarContent>

            <TopbarActions>
              <IconButton type="button">✨</IconButton>
              <IconButton type="button">⚙️</IconButton>
            </TopbarActions>
          </Topbar>

          <HeroCard>
            <Badge>Geração com IA</Badge>

            <Title>
              Monte uma trilha baseada no seu momento, objetivo e ritmo.
            </Title>

            <Subtitle>
              Escolha suas tecnologias, diga onde quer chegar e deixe a IA
              organizar um plano de estudo com etapas, metas e projetos práticos.
            </Subtitle>
          </HeroCard>

          <form onSubmit={handleGenerateTrail}>
            <FormGrid>
              <FormColumn>
                {errors.general && <ErrorMessage>{errors.general}</ErrorMessage>}

                <SectionCard>
                  <SectionHeader>
                    <SectionTitle>Qual é seu objetivo?</SectionTitle>
                    <SectionDescription>
                      A trilha será criada com foco no resultado que você quer
                      alcançar.
                    </SectionDescription>
                  </SectionHeader>

                  <OptionsGrid>
                    {goals.map((goal) => (
                      <OptionButton
                        key={goal.value}
                        type="button"
                        $selected={formData.goal === goal.value}
                        onClick={() => handleSingleSelect("goal", goal.value)}
                      >
                        <OptionIcon>{goal.icon}</OptionIcon>

                        <OptionContent>
                          <OptionTitle>{goal.title}</OptionTitle>
                          <OptionDescription>
                            {goal.description}
                          </OptionDescription>
                        </OptionContent>
                      </OptionButton>
                    ))}
                  </OptionsGrid>

                  {errors.goal && <ErrorMessage>{errors.goal}</ErrorMessage>}
                </SectionCard>

                <SectionCard>
                  <SectionHeader>
                    <SectionTitle>Qual é seu nível atual?</SectionTitle>
                    <SectionDescription>
                      Isso evita uma trilha muito fácil ou muito avançada para o
                      seu momento.
                    </SectionDescription>
                  </SectionHeader>

                  <OptionsGrid>
                    {levels.map((level) => (
                      <OptionButton
                        key={level.value}
                        type="button"
                        $selected={formData.level === level.value}
                        onClick={() => handleSingleSelect("level", level.value)}
                      >
                        <OptionIcon>{level.icon}</OptionIcon>

                        <OptionContent>
                          <OptionTitle>{level.title}</OptionTitle>
                          <OptionDescription>
                            {level.description}
                          </OptionDescription>
                        </OptionContent>
                      </OptionButton>
                    ))}
                  </OptionsGrid>

                  {errors.level && <ErrorMessage>{errors.level}</ErrorMessage>}
                </SectionCard>

                <SectionCard>
                  <SectionHeader>
                    <SectionTitle>O que você quer aprender?</SectionTitle>
                    <SectionDescription>
                      Selecione uma ou mais tecnologias para orientar a criação
                      da sua trilha.
                    </SectionDescription>
                  </SectionHeader>

                  <TagsGrid>
                    {technologies.map((technology) => (
                      <TagButton
                        key={technology}
                        type="button"
                        $selected={formData.technologies.includes(technology)}
                        onClick={() => handleTechnologySelect(technology)}
                      >
                        {technology}
                      </TagButton>
                    ))}
                  </TagsGrid>

                  <HelperText>
                    Você pode selecionar mais de uma tecnologia.
                  </HelperText>

                  {errors.technologies && (
                    <ErrorMessage>{errors.technologies}</ErrorMessage>
                  )}
                </SectionCard>

                <SectionCard>
                  <SectionHeader>
                    <SectionTitle>Quanto tempo você pode estudar?</SectionTitle>
                    <SectionDescription>
                      A IA vai ajustar o volume da trilha de acordo com sua
                      rotina.
                    </SectionDescription>
                  </SectionHeader>

                  <OptionsGrid>
                    {studyTimes.map((time) => (
                      <OptionButton
                        key={time.value}
                        type="button"
                        $selected={formData.studyTime === time.value}
                        onClick={() =>
                          handleSingleSelect("studyTime", time.value)
                        }
                      >
                        <OptionIcon>{time.icon}</OptionIcon>

                        <OptionContent>
                          <OptionTitle>{time.title}</OptionTitle>
                          <OptionDescription>
                            {time.description}
                          </OptionDescription>
                        </OptionContent>
                      </OptionButton>
                    ))}
                  </OptionsGrid>

                  {errors.studyTime && (
                    <ErrorMessage>{errors.studyTime}</ErrorMessage>
                  )}
                </SectionCard>

                <SectionCard>
                  <SectionHeader>
                    <SectionTitle>Como você prefere aprender?</SectionTitle>
                    <SectionDescription>
                      Escolha o formato que mais combina com seu jeito de
                      estudar.
                    </SectionDescription>
                  </SectionHeader>

                  <OptionsGrid>
                    {learningStyles.map((style) => (
                      <OptionButton
                        key={style.value}
                        type="button"
                        $selected={formData.learningStyle === style.value}
                        onClick={() =>
                          handleSingleSelect("learningStyle", style.value)
                        }
                      >
                        <OptionIcon>{style.icon}</OptionIcon>

                        <OptionContent>
                          <OptionTitle>{style.title}</OptionTitle>
                          <OptionDescription>
                            {style.description}
                          </OptionDescription>
                        </OptionContent>
                      </OptionButton>
                    ))}
                  </OptionsGrid>

                  {errors.learningStyle && (
                    <ErrorMessage>{errors.learningStyle}</ErrorMessage>
                  )}
                </SectionCard>

                <SectionCard>
                  <SectionHeader>
                    <SectionTitle>Alguma instrução extra?</SectionTitle>
                    <SectionDescription>
                      Campo opcional para deixar a trilha ainda mais precisa.
                    </SectionDescription>
                  </SectionHeader>

                  <TextArea
                    value={formData.extraContext}
                    onChange={handleTextChange}
                    rows={6}
                    placeholder="Exemplo: quero aprender React para criar um dashboard, melhorar meu portfólio e me preparar para uma vaga front-end..."
                  />

                  <HelperText>
                    Use esse campo para explicar dificuldades, metas ou
                    tecnologias que quer priorizar.
                  </HelperText>
                </SectionCard>

                <Actions>
                  <SecondaryButton type="button" onClick={handleReset}>
                    Limpar escolhas
                  </SecondaryButton>

                  <GenerateButton
                    type="submit"
                    disabled={!canGenerate || isGenerating}
                  >
                    {isGenerating ? "Gerando trilha..." : "Gerar trilha com IA"}
                  </GenerateButton>
                </Actions>
              </FormColumn>

              <SideColumn>
                <SummaryCard>
                  <SummaryTitle>Resumo da nova trilha</SummaryTitle>

                  <SummaryList>
                    {formData.goal && (
                      <SummaryItem>
                        Objetivo:{" "}
                        <strong>
                          {goals.find((goal) => goal.value === formData.goal)
                            ?.title}
                        </strong>
                      </SummaryItem>
                    )}

                    {formData.level && (
                      <SummaryItem>
                        Nível:{" "}
                        <strong>
                          {levels.find((level) => level.value === formData.level)
                            ?.title}
                        </strong>
                      </SummaryItem>
                    )}

                    {formData.studyTime && (
                      <SummaryItem>
                        Ritmo:{" "}
                        <strong>
                          {
                            studyTimes.find(
                              (time) => time.value === formData.studyTime
                            )?.title
                          }
                        </strong>
                      </SummaryItem>
                    )}

                    {formData.learningStyle && (
                      <SummaryItem>
                        Estilo:{" "}
                        <strong>
                          {
                            learningStyles.find(
                              (style) => style.value === formData.learningStyle
                            )?.title
                          }
                        </strong>
                      </SummaryItem>
                    )}

                    {formData.technologies.length > 0 && (
                      <SummaryItem>
                        Tecnologias:{" "}
                        <strong>{formData.technologies.join(", ")}</strong>
                      </SummaryItem>
                    )}

                    {!formData.goal &&
                      !formData.level &&
                      formData.technologies.length === 0 && (
                        <SummaryEmpty>
                          Suas escolhas vão aparecer aqui conforme você
                          preenche os campos.
                        </SummaryEmpty>
                      )}
                  </SummaryList>
                </SummaryCard>

                {isGenerating && (
                  <LoadingCard>
                    <LoadingIcon>✨</LoadingIcon>
                    <LoadingTitle>Gerando sua trilha...</LoadingTitle>
                    <LoadingText>
                      A IA está analisando objetivo, nível, tecnologias e ritmo
                      para montar uma rota mais estratégica.
                    </LoadingText>
                  </LoadingCard>
                )}

                {generatedTrail && (
                  <PreviewCard>
                    <PreviewHeader>
                      <GeneratedByTag $ai={generatedBy === "ai"}>
                        {generatedBy === "ai"
                          ? "✨ Gerada com IA (Gemini)"
                          : "⚙️ Modo demonstração (sem IA)"}
                      </GeneratedByTag>

                      <PreviewTitle>{generatedTrail.title}</PreviewTitle>

                      <PreviewText>{generatedTrail.description}</PreviewText>

                      <PreviewMeta>
                        <span>{generatedTrail.level}</span>
                        <span>{generatedTrail.study_time}</span>
                        <span>{generatedTrail.total_weeks} semanas</span>
                      </PreviewMeta>
                    </PreviewHeader>

                    <ModulesList>
                      {generatedTrail.modules.map((module) => (
                        <ModuleItem key={module.week}>
                          <ModuleNumber>S{module.week}</ModuleNumber>

                          <ModuleContent>
                            <ModuleTitle>{module.title}</ModuleTitle>

                            <ModuleGoal>
                              <strong>Meta:</strong> {module.goal}
                            </ModuleGoal>

                            {module.topics?.length > 0 && (
                              <TopicList>
                                {module.topics.map((topic) => (
                                  <TopicTag key={topic}>{topic}</TopicTag>
                                ))}
                              </TopicList>
                            )}

                            {module.contents?.length > 0 && (
                              <ContentList>
                                {module.contents.map((content) => (
                                  <ContentItem key={content.title}>
                                    <span>{content.type}</span>
                                    {content.url ? (
                                      <a
                                        href={content.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                      >
                                        {content.title}
                                      </a>
                                    ) : (
                                      content.title
                                    )}
                                  </ContentItem>
                                ))}
                              </ContentList>
                            )}

                            {module.project && (
                              <ModuleProject>
                                <strong>Projeto:</strong> {module.project}
                              </ModuleProject>
                            )}
                          </ModuleContent>
                        </ModuleItem>
                      ))}
                    </ModulesList>

                    {generatedTrail.final_project && (
                      <FinalProjectCard>
                        <FinalProjectLabel>🎯 Projeto final</FinalProjectLabel>
                        <h4>{generatedTrail.final_project.title}</h4>
                        <p>{generatedTrail.final_project.description}</p>
                      </FinalProjectCard>
                    )}

                    <PreviewActions>
                      <PrimaryLink as="button" type="button" onClick={handleReset}>
                        Gerar outra trilha
                      </PrimaryLink>

                      <SecondaryLink to="/dashboard">
                        Voltar ao dashboard
                      </SecondaryLink>
                    </PreviewActions>
                  </PreviewCard>
                )}
              </SideColumn>
            </FormGrid>
          </form>
        </Main>
      </Layout>
    </Container>
  );
}