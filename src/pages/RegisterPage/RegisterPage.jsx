// import {
//   Container,
//   LeftPanel,
//   RightPanel,
//   Form,
//   Button,
//   ToLogin,
// } from "./StylesRegisterPage.js";
// import { Link } from "react-router-dom";

// export default function RegisterPage() {
//   return (
//     <Container>
//       <LeftPanel>
//         <h1>Olá! Seja bem vindo de volta! 👋</h1>
//         <Form>
//           <input type="text" placeholder="Nome" required/>
//           <input type="email" placeholder="Email" required/>
//           <input type="password" placeholder="Senha" required/>
//           <input type="password" placeholder="Confirmação de senha" required/>
//           <Button>Entrar</Button>
//         </Form>
//         <span>
//           <ToLogin to="/login">Já tenho uma conta.</ToLogin>
//         </span>
//       </LeftPanel>

//       <RightPanel></RightPanel>
//     </Container>
//   );
// }


import { useMemo, useState } from "react";
import {
  Container,
  Content,
  LeftPanel,
  RightPanel,
  Logo,
  Badge,
  Title,
  Subtitle,
  FeatureList,
  FeatureItem,
  RegisterCard,
  CardHeader,
  CardTitle,
  CardSubtitle,
  GoogleButton,
  GoogleIcon,
  Divider,
  Form,
  FieldGroup,
  Label,
  InputWrapper,
  Input,
  PasswordToggle,
  ErrorMessage,
  SuccessMessage,
  PasswordHint,
  TermsRow,
  Checkbox,
  TermsText,
  TermsLink,
  SubmitButton,
  BottomText,
  LoginLink,
  HelperCard,
  HelperTitle,
  HelperText,
} from "./RegisterPage.js";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isFormFilled = useMemo(() => {
    return (
      formData.name.trim() &&
      formData.email.trim() &&
      formData.password.trim() &&
      formData.confirmPassword.trim()
    );
  }, [formData]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prevState) => ({
      ...prevState,
      [name]: "",
      general: "",
    }));

    setSuccessMessage("");
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Informe seu nome para criar sua conta.";
    }

    if (formData.name && formData.name.trim().length < 2) {
      newErrors.name = "Digite um nome válido.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Informe seu e-mail para continuar.";
    }

    if (formData.email && !formData.email.includes("@")) {
      newErrors.email = "Digite um e-mail válido.";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Crie uma senha para proteger sua conta.";
    }

    if (formData.password && formData.password.length < 8) {
      newErrors.password = "A senha precisa ter pelo menos 8 caracteres.";
    }

    if (
      formData.password &&
      (!/[A-Za-z]/.test(formData.password) || !/[0-9]/.test(formData.password))
    ) {
      newErrors.password = "Use letras e números para criar uma senha mais segura.";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Confirme sua senha para continuar.";
    }

    if (
      formData.password &&
      formData.confirmPassword &&
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword = "As senhas não são iguais.";
    }

    if (!formData.termsAccepted) {
      newErrors.termsAccepted = "Você precisa aceitar os termos para criar sua conta.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    try {
      setIsLoading(true);

      const registerData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        createdAt: new Date().toISOString(),
      };

      console.log("Cadastro com e-mail e senha:", registerData);

      // Aqui futuramente você conecta com Firebase Authentication:
      // await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      // await updateProfile(auth.currentUser, { displayName: formData.name });

      setSuccessMessage("Conta criada com sucesso! Agora vamos montar sua primeira rota.");

      // Depois do cadastro, você pode redirecionar:
      // navigate("/onboarding");
    } catch (error) {
      console.error(error);

      setErrors({
        general:
          "Não foi possível criar sua conta. Verifique os dados e tente novamente.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleGoogleRegister() {
    try {
      setIsLoading(true);

      console.log("Criar conta com Google");

      // Aqui futuramente você conecta com Firebase Authentication:
      // const provider = new GoogleAuthProvider();
      // await signInWithPopup(auth, provider);

      setSuccessMessage("Conta criada com Google! Agora vamos montar sua primeira rota.");

      // Depois do cadastro, você pode redirecionar:
      // navigate("/onboarding");
    } catch (error) {
      console.error(error);

      setErrors({
        general: "Não foi possível criar conta com Google. Tente novamente.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Container>
      <Content>
        <LeftPanel>
          <Logo>RotaDev</Logo>

          <Badge>Comece sua jornada dev</Badge>

          <Title>
            Crie sua conta e descubra sua próxima rota.
          </Title>

          <Subtitle>
            Responda um onboarding rápido, escolha seus interesses e receba uma
            trilha de estudos personalizada para evoluir com mais clareza.
          </Subtitle>

          <FeatureList>
            <FeatureItem>
              <strong>Cadastro rápido</strong>
              <span>Entre com e-mail e senha ou continue com sua conta Google.</span>
            </FeatureItem>

            <FeatureItem>
              <strong>Onboarding inteligente</strong>
              <span>A plataforma entende seu momento antes de gerar sua trilha.</span>
            </FeatureItem>

            <FeatureItem>
              <strong>Plano personalizado</strong>
              <span>Receba etapas, metas, conteúdos e projetos práticos.</span>
            </FeatureItem>
          </FeatureList>

          <HelperCard>
            <HelperTitle>Você não começa perdido.</HelperTitle>

            <HelperText>
              O RotaDev organiza seus interesses em uma rota clara para você
              estudar com direção, progresso e prática.
            </HelperText>
          </HelperCard>
        </LeftPanel>

        <RightPanel>
          <RegisterCard>
            <CardHeader>
              <CardTitle>Crie sua conta</CardTitle>

              <CardSubtitle>
                Leva menos de um minuto para começar sua jornada.
              </CardSubtitle>
            </CardHeader>

            <GoogleButton
              type="button"
              onClick={handleGoogleRegister}
              disabled={isLoading}
            >
              <GoogleIcon>G</GoogleIcon>
              Criar conta com Google
            </GoogleButton>

            <Divider>
              <span>ou cadastre com e-mail</span>
            </Divider>

            <Form onSubmit={handleSubmit}>
              {errors.general && <ErrorMessage>{errors.general}</ErrorMessage>}

              {successMessage && (
                <SuccessMessage>{successMessage}</SuccessMessage>
              )}

              <FieldGroup>
                <Label htmlFor="name">Nome</Label>

                <InputWrapper>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                </InputWrapper>

                {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="email">E-mail</Label>

                <InputWrapper>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seuemail@exemplo.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                </InputWrapper>

                {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="password">Senha</Label>

                <InputWrapper>
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Crie uma senha"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />

                  <PasswordToggle
                    type="button"
                    onClick={() => setShowPassword((prevState) => !prevState)}
                  >
                    {showPassword ? "Ocultar" : "Mostrar"}
                  </PasswordToggle>
                </InputWrapper>

                <PasswordHint>
                  Use pelo menos 8 caracteres, com letras e números.
                </PasswordHint>

                {errors.password && (
                  <ErrorMessage>{errors.password}</ErrorMessage>
                )}
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="confirmPassword">Confirmar senha</Label>

                <InputWrapper>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Repita sua senha"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />

                  <PasswordToggle
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((prevState) => !prevState)
                    }
                  >
                    {showConfirmPassword ? "Ocultar" : "Mostrar"}
                  </PasswordToggle>
                </InputWrapper>

                {errors.confirmPassword && (
                  <ErrorMessage>{errors.confirmPassword}</ErrorMessage>
                )}
              </FieldGroup>

              <TermsRow>
                <Checkbox
                  type="checkbox"
                  name="termsAccepted"
                  checked={formData.termsAccepted}
                  onChange={handleChange}
                />

                <TermsText>
                  Li e aceito os{" "}
                  <TermsLink to="/termos">Termos de Uso</TermsLink> e a{" "}
                  <TermsLink to="/privacidade">
                    Política de Privacidade
                  </TermsLink>
                  .
                </TermsText>
              </TermsRow>

              {errors.termsAccepted && (
                <ErrorMessage>{errors.termsAccepted}</ErrorMessage>
              )}

              <SubmitButton
                type="submit"
                disabled={!isFormFilled || isLoading}
              >
                {isLoading ? "Criando conta..." : "Criar minha conta"}
              </SubmitButton>
            </Form>

            <BottomText>
              Já tem uma conta?
              <LoginLink to="/login"> Entrar agora</LoginLink>
            </BottomText>
          </RegisterCard>
        </RightPanel>
      </Content>
    </Container>
  );
}