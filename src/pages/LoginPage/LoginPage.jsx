import { Container, LeftPanel, RightPanel, Form, Button, ToRegister } from './StylesLoginPage.js';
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
}