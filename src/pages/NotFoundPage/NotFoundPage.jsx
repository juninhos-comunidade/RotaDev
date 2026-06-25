import { Link } from "react-router-dom";
import styled from "styled-components";

const Container = styled.main`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 24px;
  text-align: center;
  background:
    radial-gradient(circle at top left, rgba(124, 58, 237, 0.24), transparent 34%),
    #070b14;
  color: #f8fafc;
`;

const Code = styled.span`
  font-size: 72px;
  font-weight: 900;
  letter-spacing: -0.04em;
  background: linear-gradient(135deg, #a78bfa, #22c55e);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 800;
`;

const Text = styled.p`
  color: #94a3b8;
  max-width: 420px;
  line-height: 1.6;
`;

const HomeLink = styled(Link)`
  margin-top: 8px;
  padding: 12px 22px;
  border-radius: 999px;
  background: #7c3aed;
  color: #ffffff;
  font-weight: 800;
  text-decoration: none;

  &:hover {
    background: #8b5cf6;
  }
`;

export default function NotFoundPage() {
  return (
    <Container>
      <Code>404</Code>
      <Title>Página não encontrada</Title>
      <Text>
        A página que você tentou acessar não existe (ou ainda não foi criada).
        Volte para o início e continue sua rota.
      </Text>
      <HomeLink to="/dashboard">Ir para o Dashboard</HomeLink>
    </Container>
  );
}
