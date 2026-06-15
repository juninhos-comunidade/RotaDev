/*import { Container, LeftPanel, RightPanel, Form, Button, ToRegister } from './StylesLoginPage.js';
import { Link } from 'react-router-dom';

export default function LoginPage() {
  return (
    <Container>
      <LeftPanel>
        <h1>Olá! Seja bem vindo de volta! 👋</h1>
        <Form>
          <input type="email" placeholder="Email" required/>
          <input type="password" placeholder="Senha" required/>
          <Button>Entrar</Button>
        </Form>
        <span><ToRegister to="/register">Ainda não tenho uma conta</ToRegister></span>
      </LeftPanel>

      <RightPanel>
        
      </RightPanel>
    </Container>
  );
}*/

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
  LoginCard,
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
  OptionsRow,
  RememberLabel,
  Checkbox,
  ForgotLink,
  SubmitButton,
  BottomText,
  RegisterLink,
  HelperCard,
  HelperTitle,
  HelperText,
} from "./LoginPage.js";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: true,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const isFormFilled = useMemo(() => {
    return formData.email.trim() && formData.password.trim();
  }, [formData.email, formData.password]);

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
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Informe seu e-mail para continuar.";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Informe sua senha para acessar sua conta.";
    }

    if (formData.email && !formData.email.includes("@")) {
      newErrors.email = "Digite um e-mail válido.";
    }

    if (formData.password && formData.password.length < 6) {
      newErrors.password = "A senha precisa ter pelo menos 6 caracteres.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    try {
      setIsLoading(true);

      const loginData = {
        email: formData.email,
        password: formData.password,
        remember: formData.remember,
      };

      console.log("Login com e-mail e senha:", loginData);

      // Aqui futuramente você conecta com Firebase Authentication:
      // await signInWithEmailAndPassword(auth, formData.email, formData.password);

      alert("Login realizado com sucesso!");

      // Depois do login, você pode redirecionar:
      // navigate("/dashboard");
    } catch (error) {
      console.error(error);

      setErrors({
        general: "Não foi possível entrar. Verifique seus dados e tente novamente.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleGoogleLogin() {
    try {
      setIsLoading(true);

      console.log("Entrar com Google");

      // Aqui futuramente você conecta com Firebase Authentication:
      // const provider = new GoogleAuthProvider();
      // await signInWithPopup(auth, provider);

      alert("Login com Google realizado com sucesso!");

      // Depois do login, você pode redirecionar:
      // navigate("/dashboard");
    } catch (error) {
      console.error(error);

      setErrors({
        general: "Não foi possível entrar com Google. Tente novamente.",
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

          <Badge>Hub inteligente de estudos</Badge>

          <Title>
            Entre na sua rota de evolução como dev.
          </Title>

          <Subtitle>
            Acesse sua conta para continuar sua trilha, acompanhar seu progresso
            e desbloquear novas conquistas conforme avança.
          </Subtitle>

          <FeatureList>
            <FeatureItem>
              <strong>Trilhas personalizadas</strong>
              <span>Estude com uma rota criada para seu momento.</span>
            </FeatureItem>

            <FeatureItem>
              <strong>Progresso em tempo real</strong>
              <span>Veja exatamente o que já concluiu e o próximo passo.</span>
            </FeatureItem>

            <FeatureItem>
              <strong>Badges e conquistas</strong>
              <span>Ganhe recompensas conforme evolui nos estudos.</span>
            </FeatureItem>
          </FeatureList>

          <HelperCard>
            <HelperTitle>Primeiro acesso?</HelperTitle>

            <HelperText>
              Crie sua conta e responda o onboarding para a IA montar sua
              primeira trilha de estudos.
            </HelperText>
          </HelperCard>
        </LeftPanel>

        <RightPanel>
          <LoginCard>
            <CardHeader>
              <CardTitle>Bem-vindo de volta</CardTitle>

              <CardSubtitle>
                Faça login para continuar de onde parou.
              </CardSubtitle>
            </CardHeader>

            <GoogleButton
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              <GoogleIcon>G</GoogleIcon>
              Entrar com Google
            </GoogleButton>

            <Divider>
              <span>ou entre com e-mail</span>
            </Divider>

            <Form onSubmit={handleSubmit}>
              {errors.general && (
                <ErrorMessage>{errors.general}</ErrorMessage>
              )}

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

                {errors.email && (
                  <ErrorMessage>{errors.email}</ErrorMessage>
                )}
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="password">Senha</Label>

                <InputWrapper>
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Digite sua senha"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />

                  <PasswordToggle
                    type="button"
                    onClick={() => setShowPassword((prevState) => !prevState)}
                  >
                    {showPassword ? "Ocultar" : "Mostrar"}
                  </PasswordToggle>
                </InputWrapper>

                {errors.password && (
                  <ErrorMessage>{errors.password}</ErrorMessage>
                )}
              </FieldGroup>

              <OptionsRow>
                <RememberLabel>
                  <Checkbox
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                  />
                  Manter conectado
                </RememberLabel>

                <ForgotLink to="/recuperar-senha">
                  Esqueci minha senha
                </ForgotLink>
              </OptionsRow>

              <SubmitButton
                type="submit"
                disabled={!isFormFilled || isLoading}
              >
                {isLoading ? "Entrando..." : "Entrar na minha conta"}
              </SubmitButton>
            </Form>

            <BottomText>
              Ainda não tem uma conta?
              <RegisterLink to="/register"> Criar conta grátis</RegisterLink>
            </BottomText>
          </LoginCard>
        </RightPanel>
      </Content>
    </Container>
  );
}