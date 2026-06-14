import { Container, LeftPanel, RightPanel, Form, Button } from './LoginPage.js';

export default function LoginPage() {
  return (
    <Container>
      <LeftPanel>
        <h1>Olá! Seja bem vindo de volta! 👋</h1>
        <Form>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Senha" />
          <Button>Entrar</Button>
        </Form>
        <span><a href="/register">Ainda não tenho uma conta</a></span>
      </LeftPanel>

      <RightPanel>
        
      </RightPanel>
    </Container>
  );
}