import {
  Container,
  LeftPanel,
  RightPanel,
  Form,
  Button,
  ToLogin,
} from "./StylesRegisterPage.js";
import { Link } from "react-router-dom";

export default function RegisterPage() {
  return (
    <Container>
      <LeftPanel>
        <h1>Olá! Seja bem vindo de volta! 👋</h1>
        <Form>
          <input type="text" placeholder="Nome" required/>
          <input type="email" placeholder="Email" required/>
          <input type="password" placeholder="Senha" required/>
          <input type="password" placeholder="Confirmação de senha" required/>
          <Button>Entrar</Button>
        </Form>
        <span>
          <ToLogin to="/login">Já tenho uma conta.</ToLogin>
        </span>
      </LeftPanel>

      <RightPanel></RightPanel>
    </Container>
  );
}
