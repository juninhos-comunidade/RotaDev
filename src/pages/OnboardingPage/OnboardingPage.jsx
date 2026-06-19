import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateTrail } from "../../services/api.js";
import { saveTrail } from "../../services/trailStorage.js";
import {
  Container,
  Content,
  LeftPanel,
  RightPanel,
  Logo,
  Badge,
  Title,
  Subtitle,
  ProgressWrapper,
  ProgressTop,
  ProgressBar,
  ProgressFill,
  QuestionCard,
  QuestionHeader,
  StepLabel,
  QuestionTitle,
  QuestionSubtitle,
  OptionsGrid,
  OptionButton,
  OptionIcon,
  OptionContent,
  OptionTitle,
  OptionDescription,
  TextArea,
  Actions,
  BackButton,
  NextButton,
  SummaryCard,
  SummaryTitle,
  SummaryList,
  SummaryItem,
  SummaryEmpty,
  HelperText,
} from "./OnboardingPage.js";

const questions = [
  {
    id: "level",
    type: "single",
    step: "Etapa 01",
    title: "Qual é seu momento como dev?",
    subtitle:
      "Isso ajuda a IA a entender o nível da trilha que precisa ser criada para você.",
    options: [
      {
        value: "zero",
        icon: "🌱",
        title: "Estou começando do zero",
        description: "Quero entender os primeiros passos da programação.",
      },
      {
        value: "basic",
        icon: "💻",
        title: "Já sei o básico",
        description:
          "Conheço algumas tecnologias, mas ainda preciso de direção.",
      },
      {
        value: "intermediate",
        icon: "🚀",
        title: "Já faço projetos",
        description: "Quero evoluir, ganhar consistência e montar portfólio.",
      },
      {
        value: "career",
        icon: "🎯",
        title: "Quero me preparar para vagas",
        description: "Meu foco é estudo com prática, portfólio e mercado.",
      },
    ],
  },
  {
    id: "goal",
    type: "single",
    step: "Etapa 02",
    title: "Qual é seu principal objetivo agora?",
    subtitle:
      "Escolha o objetivo que mais combina com o que você quer alcançar nos próximos meses.",
    options: [
      {
        value: "first-job",
        icon: "🧑‍💼",
        title: "Conseguir minha primeira vaga",
        description: "Quero estudar com foco em empregabilidade.",
      },
      {
        value: "portfolio",
        icon: "📁",
        title: "Criar projetos para portfólio",
        description: "Quero sair da teoria e construir projetos reais.",
      },
      {
        value: "frontend",
        icon: "🎨",
        title: "Melhorar no Front-end",
        description: "Quero evoluir em interface, componentes e experiência.",
      },
      {
        value: "backend",
        icon: "⚙️",
        title: "Melhorar no Back-end",
        description:
          "Quero aprender APIs, banco de dados e lógica de servidor.",
      },
      {
        value: "fullstack",
        icon: "🧩",
        title: "Virar Full Stack",
        description: "Quero entender o fluxo completo de uma aplicação.",
      },
      {
        value: "fundamentals",
        icon: "📚",
        title: "Reforçar fundamentos",
        description: "Quero melhorar lógica, base e boas práticas.",
      },
    ],
  },
  {
    id: "areas",
    type: "multiple",
    step: "Etapa 03",
    title: "Quais áreas você tem interesse?",
    subtitle:
      "Você pode escolher mais de uma. Isso ajuda a montar uma trilha mais completa.",
    options: [
      {
        value: "frontend",
        icon: "🖥️",
        title: "Front-end",
        description: "Interfaces, telas, componentes e experiência do usuário.",
      },
      {
        value: "backend",
        icon: "🗄️",
        title: "Back-end",
        description: "APIs, servidores, autenticação e regras de negócio.",
      },
      {
        value: "mobile",
        icon: "📱",
        title: "Mobile",
        description: "Aplicativos para celular e experiências responsivas.",
      },
      {
        value: "data",
        icon: "📊",
        title: "Dados",
        description: "Banco de dados, análise e organização de informações.",
      },
      {
        value: "ai",
        icon: "🤖",
        title: "Inteligência Artificial",
        description: "Uso de IA em produtos, automações e aplicações.",
      },
      {
        value: "devops",
        icon: "☁️",
        title: "Deploy e DevOps",
        description: "Publicação, infraestrutura e ambientes de produção.",
      },
    ],
  },
  {
    id: "technologies",
    type: "multiple",
    step: "Etapa 04",
    title: "Quais tecnologias você quer aprender?",
    subtitle:
      "Selecione as tecnologias que mais fazem sentido para sua próxima fase.",
    options: [
      {
        value: "html",
        icon: "🔤",
        title: "HTML",
        description: "Estrutura base das páginas web.",
      },
      {
        value: "css",
        icon: "🎨",
        title: "CSS",
        description: "Estilização, responsividade e layout.",
      },
      {
        value: "javascript",
        icon: "🟨",
        title: "JavaScript",
        description: "Lógica, interatividade e base do front-end moderno.",
      },
      {
        value: "react",
        icon: "⚛️",
        title: "React",
        description: "Componentização e criação de interfaces modernas.",
      },
      {
        value: "node",
        icon: "🟩",
        title: "Node.js",
        description: "JavaScript no back-end e criação de APIs.",
      },
      {
        value: "typescript",
        icon: "🔷",
        title: "TypeScript",
        description: "JavaScript com tipagem e mais segurança no código.",
      },
      {
        value: "database",
        icon: "🗃️",
        title: "Banco de Dados",
        description: "Modelagem, consultas e persistência de dados.",
      },
      {
        value: "git",
        icon: "🌿",
        title: "Git e GitHub",
        description: "Versionamento, branches e colaboração em projetos.",
      },
    ],
  },
  {
    id: "studyTime",
    type: "single",
    step: "Etapa 05",
    title: "Quanto tempo você consegue estudar por semana?",
    subtitle:
      "A trilha será organizada de acordo com seu ritmo real de estudo.",
    options: [
      {
        value: "2h",
        icon: "⏱️",
        title: "Até 2 horas",
        description: "Quero uma trilha leve e bem objetiva.",
      },
      {
        value: "5h",
        icon: "🕔",
        title: "De 3 a 5 horas",
        description: "Consigo estudar algumas vezes durante a semana.",
      },
      {
        value: "10h",
        icon: "🔥",
        title: "De 6 a 10 horas",
        description: "Quero acelerar minha evolução com consistência.",
      },
      {
        value: "more",
        icon: "⚡",
        title: "Mais de 10 horas",
        description: "Quero uma trilha mais intensa e desafiadora.",
      },
    ],
  },
  {
    id: "learningStyle",
    type: "single",
    step: "Etapa 06",
    title: "Como você prefere aprender?",
    subtitle:
      "A IA pode adaptar a trilha para combinar teoria, prática e projetos.",
    options: [
      {
        value: "practice",
        icon: "🛠️",
        title: "Com projetos práticos",
        description: "Quero aprender construindo coisas reais.",
      },
      {
        value: "theory-practice",
        icon: "📘",
        title: "Teoria + prática",
        description: "Quero entender o conceito e depois aplicar.",
      },
      {
        value: "challenge",
        icon: "🏆",
        title: "Com desafios",
        description: "Quero exercícios, metas e evolução por etapas.",
      },
      {
        value: "guided",
        icon: "🧭",
        title: "Passo a passo guiado",
        description: "Quero uma rota clara, sem ficar perdido.",
      },
    ],
  },
  {
    id: "extraContext",
    type: "text",
    step: "Etapa 07",
    title: "Quer contar algo a mais?",
    subtitle:
      "Esse campo é opcional. Você pode explicar melhor seu objetivo, dificuldade ou tecnologia que quer priorizar.",
    placeholder:
      "Exemplo: quero aprender React para criar projetos reais e conseguir meu primeiro estágio...",
  },
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({
    level: "",
    goal: "",
    areas: [],
    technologies: [],
    studyTime: "",
    learningStyle: "",
    extraContext: "",
  });

  const currentQuestion = questions[currentStep];
  const isLastStep = currentStep === questions.length - 1;

  const progress = useMemo(() => {
    return Math.round(((currentStep + 1) / questions.length) * 100);
  }, [currentStep]);

  function handleSelect(question, optionValue) {
    if (question.type === "multiple") {
      const currentValues = answers[question.id];

      const alreadySelected = currentValues.includes(optionValue);

      const updatedValues = alreadySelected
        ? currentValues.filter((item) => item !== optionValue)
        : [...currentValues, optionValue];

      setAnswers((prevState) => ({
        ...prevState,
        [question.id]: updatedValues,
      }));

      return;
    }

    setAnswers((prevState) => ({
      ...prevState,
      [question.id]: optionValue,
    }));
  }

  function handleTextChange(event) {
    setAnswers((prevState) => ({
      ...prevState,
      extraContext: event.target.value,
    }));
  }

  function isOptionSelected(question, optionValue) {
    const answer = answers[question.id];

    if (question.type === "multiple") {
      return answer.includes(optionValue);
    }

    return answer === optionValue;
  }

  function isCurrentStepValid() {
    const answer = answers[currentQuestion.id];

    if (currentQuestion.type === "text") {
      return true;
    }

    if (currentQuestion.type === "multiple") {
      return answer.length > 0;
    }

    return Boolean(answer);
  }

  function handleNextStep() {
    if (!isCurrentStepValid() || isGenerating) return;

    if (isLastStep) {
      handleSubmit();
      return;
    }

    setCurrentStep((prevStep) => prevStep + 1);
  }

  function handlePreviousStep() {
    if (currentStep === 0) return;

    setCurrentStep((prevStep) => prevStep - 1);
  }

  async function handleSubmit() {
    try {
      setIsGenerating(true);
      setSubmitError("");

      // Monta as áreas de interesse para enriquecer o contexto enviado à IA.
      const areaLabels = getSelectedLabels("areas");
      const techLabels = getSelectedLabels("technologies");

      const extraContext = [
        answers.extraContext,
        areaLabels.length ? `Áreas de interesse: ${areaLabels.join(", ")}.` : "",
      ]
        .filter(Boolean)
        .join(" ");

      // Converte os códigos do onboarding em rótulos legíveis para a IA.
      const formData = {
        goal: getSelectedLabels("goal")[0] || answers.goal,
        level: getSelectedLabels("level")[0] || answers.level,
        technologies: techLabels.length ? techLabels : answers.technologies,
        studyTime: getSelectedLabels("studyTime")[0] || answers.studyTime,
        learningStyle: getSelectedLabels("learningStyle")[0] || answers.learningStyle,
        extraContext,
      };

      const response = await generateTrail(formData);

      saveTrail(response);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error(error);

      setSubmitError(
        "Não foi possível gerar sua trilha agora. Verifique se o servidor está ativo e tente novamente.",
      );
    } finally {
      setIsGenerating(false);
    }
  }

  function getSelectedLabels(questionId) {
    const question = questions.find((item) => item.id === questionId);
    const answer = answers[questionId];

    if (!question || !answer || answer.length === 0) return [];

    if (Array.isArray(answer)) {
      return question.options
        .filter((option) => answer.includes(option.value))
        .map((option) => option.title);
    }

    const selectedOption = question.options?.find(
      (option) => option.value === answer,
    );

    return selectedOption ? [selectedOption.title] : [];
  }

  return (
    <Container>
      <Content>
        <LeftPanel>
          <Logo>RotaDev</Logo>

          <Badge>Onboarding inteligente</Badge>

          <Title>Vamos montar sua primeira rota de estudos.</Title>

          <Subtitle>
            Responda algumas perguntas rápidas para a IA entender seu momento,
            seus interesses e o melhor caminho para sua evolução como dev.
          </Subtitle>

          <SummaryCard>
            <SummaryTitle>Suas escolhas</SummaryTitle>

            <SummaryList>
              {getSelectedLabels("level").map((item) => (
                <SummaryItem key={item}>{item}</SummaryItem>
              ))}

              {getSelectedLabels("goal").map((item) => (
                <SummaryItem key={item}>{item}</SummaryItem>
              ))}

              {getSelectedLabels("areas").map((item) => (
                <SummaryItem key={item}>{item}</SummaryItem>
              ))}

              {getSelectedLabels("technologies").map((item) => (
                <SummaryItem key={item}>{item}</SummaryItem>
              ))}

              {getSelectedLabels("studyTime").map((item) => (
                <SummaryItem key={item}>{item}</SummaryItem>
              ))}

              {getSelectedLabels("learningStyle").map((item) => (
                <SummaryItem key={item}>{item}</SummaryItem>
              ))}

              {!answers.level &&
                !answers.goal &&
                answers.areas.length === 0 &&
                answers.technologies.length === 0 && (
                  <SummaryEmpty>
                    Suas respostas vão aparecer aqui conforme você avança.
                  </SummaryEmpty>
                )}
            </SummaryList>
          </SummaryCard>
        </LeftPanel>

        <RightPanel>
          <ProgressWrapper>
            <ProgressTop>
              <span>
                Pergunta {currentStep + 1} de {questions.length}
              </span>

              <strong>{progress}%</strong>
            </ProgressTop>

            <ProgressBar>
              <ProgressFill style={{ width: `${progress}%` }} />
            </ProgressBar>
          </ProgressWrapper>

          <QuestionCard>
            <QuestionHeader>
              <StepLabel>{currentQuestion.step}</StepLabel>

              <QuestionTitle>{currentQuestion.title}</QuestionTitle>

              <QuestionSubtitle>{currentQuestion.subtitle}</QuestionSubtitle>
            </QuestionHeader>

            {currentQuestion.type !== "text" && (
              <OptionsGrid>
                {currentQuestion.options.map((option) => (
                  <OptionButton
                    key={option.value}
                    type="button"
                    $selected={isOptionSelected(currentQuestion, option.value)}
                    onClick={() => handleSelect(currentQuestion, option.value)}
                    aria-pressed={isOptionSelected(
                      currentQuestion,
                      option.value,
                    )}
                  >
                    <OptionIcon>{option.icon}</OptionIcon>

                    <OptionContent>
                      <OptionTitle>{option.title}</OptionTitle>

                      <OptionDescription>
                        {option.description}
                      </OptionDescription>
                    </OptionContent>
                  </OptionButton>
                ))}
              </OptionsGrid>
            )}

            {currentQuestion.type === "text" && (
              <TextArea
                value={answers.extraContext}
                onChange={handleTextChange}
                placeholder={currentQuestion.placeholder}
                rows={7}
              />
            )}

            {!isCurrentStepValid() && currentQuestion.type !== "text" && (
              <HelperText>
                Escolha pelo menos uma opção para continuar.
              </HelperText>
            )}

            {currentQuestion.type === "multiple" && (
              <HelperText>Você pode selecionar mais de uma opção.</HelperText>
            )}

            {currentQuestion.type === "text" && (
              <HelperText>
                Campo opcional. Use apenas se quiser deixar sua trilha mais
                personalizada.
              </HelperText>
            )}

            {submitError && <HelperText>⚠️ {submitError}</HelperText>}

            <Actions>
              <BackButton
                type="button"
                onClick={handlePreviousStep}
                disabled={currentStep === 0 || isGenerating}
              >
                Voltar
              </BackButton>

              <NextButton
                type="button"
                onClick={handleNextStep}
                disabled={!isCurrentStepValid() || isGenerating}
              >
                {isGenerating
                  ? "Gerando sua trilha..."
                  : isLastStep
                    ? "Finalizar e gerar trilha"
                    : "Continuar"}
              </NextButton>
            </Actions>
          </QuestionCard>
        </RightPanel>
      </Content>
    </Container>
  );
}
