import { Container, LeftPanel, RightPanel, Form, Button } from './RegisterPage.JS'

export default function RegisterPage() {
  return (
     <Container>
          <LeftPanel>
            <h1>Olá! Seja bem vindo de volta! 👋</h1>
            <Form>
              <input type="text" placeholder="Nome" />
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Senha" />
              <input type="password" placeholder="Confirmação de senha" />
              <Button>Entrar</Button>
            </Form>
            <span><a href="/login">Já tenho uma conta.</a></span>
          </LeftPanel>
    
          <RightPanel>
            
          </RightPanel>
        </Container>
  );
}
