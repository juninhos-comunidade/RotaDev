import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";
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
} from "../DashboardPage/DashboardPage.js";
import styled from "styled-components";
import { supabase } from "../../lib/supabase.js";

const Content = styled.div`
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 560px;
`;

const Card = styled.div`
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(148,163,184,0.12);
  border-radius: 16px;
  padding: 28px;
`;

const CardTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #f1f5f9;
  margin-bottom: 20px;
`;

const AvatarBig = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, #7c3aed, #3b82f6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 16px;
`;

const InfoRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 16px;
`;

const InfoLabel = styled.span`
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #64748b;
  font-weight: 600;
`;

const InfoValue = styled.span`
  font-size: 15px;
  color: #e2e8f0;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
`;

const Label = styled.label`
  font-size: 13px;
  color: #94a3b8;
  font-weight: 500;
`;

const Input = styled.input`
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(148,163,184,0.18);
  border-radius: 10px;
  padding: 10px 14px;
  color: #f1f5f9;
  font-size: 14px;
  outline: none;
  &:focus { border-color: rgba(139,92,246,0.5); }
`;

const SaveButton = styled.button`
  padding: 10px 24px;
  background: rgba(139,92,246,0.2);
  border: 1px solid rgba(139,92,246,0.4);
  border-radius: 10px;
  color: #c4b5fd;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  &:hover { background: rgba(139,92,246,0.35); }
  &:disabled { opacity: 0.5; cursor: default; }
`;

const SuccessMsg = styled.p`
  color: #4ade80;
  font-size: 13px;
  margin-top: 8px;
`;

const ErrorMsg = styled.p`
  color: #f87171;
  font-size: 13px;
  margin-top: 8px;
`;

export default function PerfilPage() {
  const { user: authUser, logout } = useAuth();
  const navigate = useNavigate();

  const currentName = authUser?.user_metadata?.display_name || authUser?.email?.split("@")[0] || "Dev";
  const userAvatar = currentName.charAt(0).toUpperCase();

  const [nome, setNome] = useState(currentName);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [erro, setErro] = useState("");

  async function salvarPerfil() {
    setSaving(true);
    setMsg("");
    setErro("");
    try {
      const { error } = await supabase.auth.updateUser({
        data: { display_name: nome.trim() },
      });
      if (error) throw error;
      setMsg("Perfil atualizado com sucesso!");
    } catch {
      setErro("Erro ao salvar o perfil. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <Container>
      <Layout>
        <Sidebar>
          <div>
            <Logo to="/dashboard">RotaDev</Logo>
            <Nav>
              <NavItem to="/dashboard">Dashboard</NavItem>
              <NavItem to="/new-trail">Nova trilha</NavItem>
              <NavItem to="/interesses">Interesses</NavItem>
              <NavItem to="/badges">Badges</NavItem>
              <NavItem to="/perfil" $active>Perfil</NavItem>
            </Nav>
          </div>
          <SidebarFooter>
            <UserMiniCard>
              <Avatar>{userAvatar}</Avatar>
              <UserInfo>
                <strong>{currentName}</strong>
                <span>{authUser?.email}</span>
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
              <PageLabel>Perfil</PageLabel>
              <h2>Suas informações</h2>
            </TopbarContent>
          </Topbar>

          <Content>
            <Card>
              <AvatarBig>{userAvatar}</AvatarBig>
              <InfoRow>
                <InfoLabel>E-mail</InfoLabel>
                <InfoValue>{authUser?.email}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Membro desde</InfoLabel>
                <InfoValue>
                  {authUser?.created_at
                    ? new Date(authUser.created_at).toLocaleDateString("pt-BR")
                    : "—"}
                </InfoValue>
              </InfoRow>
            </Card>

            <Card>
              <CardTitle>Editar perfil</CardTitle>
              <FieldGroup>
                <Label htmlFor="nome">Nome de exibição</Label>
                <Input
                  id="nome"
                  value={nome}
                  onChange={e => setNome(e.target.value)}
                  placeholder="Seu nome"
                />
              </FieldGroup>
              <SaveButton onClick={salvarPerfil} disabled={saving || !nome.trim()}>
                {saving ? "Salvando..." : "Salvar alterações"}
              </SaveButton>
              {msg && <SuccessMsg>{msg}</SuccessMsg>}
              {erro && <ErrorMsg>{erro}</ErrorMsg>}
            </Card>
          </Content>
        </Main>
      </Layout>
    </Container>
  );
}
