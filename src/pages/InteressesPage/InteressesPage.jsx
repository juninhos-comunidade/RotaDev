import { useState, useEffect } from "react";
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

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const Content = styled.div`
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(148, 163, 184, 0.12);
  border-radius: 16px;
  padding: 24px;
`;

const CardTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #f1f5f9;
  margin-bottom: 16px;
`;

const InputRow = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
`;

const Input = styled.input`
  flex: 1;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(148,163,184,0.18);
  border-radius: 10px;
  padding: 10px 14px;
  color: #f1f5f9;
  font-size: 14px;
  outline: none;
  &::placeholder { color: #64748b; }
  &:focus { border-color: rgba(139,92,246,0.5); }
`;

const AddButton = styled.button`
  padding: 10px 20px;
  background: rgba(139,92,246,0.2);
  border: 1px solid rgba(139,92,246,0.4);
  border-radius: 10px;
  color: #c4b5fd;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  &:hover { background: rgba(139,92,246,0.35); }
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Tag = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(139,92,246,0.15);
  border: 1px solid rgba(139,92,246,0.3);
  border-radius: 20px;
  padding: 6px 14px;
  font-size: 13px;
  color: #c4b5fd;
`;

const RemoveBtn = styled.button`
  background: none;
  border: none;
  color: #f87171;
  cursor: pointer;
  padding: 0;
  font-size: 14px;
  line-height: 1;
  &:hover { color: #fca5a5; }
`;

const EmptyMsg = styled.p`
  color: #64748b;
  font-size: 14px;
  text-align: center;
  padding: 20px 0;
`;

const ErrorMsg = styled.p`
  color: #f87171;
  font-size: 13px;
  margin-top: 8px;
`;

export default function InteressesPage() {
  const { user: authUser, logout } = useAuth();
  const navigate = useNavigate();

  const userName = authUser?.user_metadata?.display_name || authUser?.email?.split("@")[0] || "Dev";
  const userAvatar = userName.charAt(0).toUpperCase();

  const [interesses, setInteresses] = useState([]);
  const [novoInteresse, setNovoInteresse] = useState("");
  const [editando, setEditando] = useState(null); 
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(true);

  async function getHeaders() {
    const { data: { session } } = await supabase.auth.getSession();
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session?.access_token}`,
    };
  }

  async function carregarInteresses() {
    try {
      const res = await fetch(`${API_BASE_URL}/interesses/`, { headers: await getHeaders() });
      const data = await res.json();
      setInteresses(data.interesses || []);
    } catch {
      setErro("Erro ao carregar interesses.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { carregarInteresses(); }, []);

  async function adicionarInteresse() {
    if (!novoInteresse.trim()) return;
    setErro("");
    try {
      const res = await fetch(`${API_BASE_URL}/interesses/`, {
        method: "POST",
        headers: await getHeaders(),
        body: JSON.stringify({ tecnologia: novoInteresse.trim() }),
      });
      if (res.status === 409) { setErro("Tecnologia já cadastrada."); return; }
      if (!res.ok) throw new Error();
      setNovoInteresse("");
      await carregarInteresses();
    } catch {
      setErro("Erro ao adicionar interesse.");
    }
  }

  async function removerInteresse(id) {
    try {
      await fetch(`${API_BASE_URL}/interesses/${id}`, {
        method: "DELETE",
        headers: await getHeaders(),
      });
      await carregarInteresses();
    } catch {
      setErro("Erro ao remover interesse.");
    }
  }

  async function salvarEdicao(id) {
    if (!editando?.valor.trim()) return;
    try {
      await fetch(`${API_BASE_URL}/interesses/${id}`, {
        method: "PUT",
        headers: await getHeaders(),
        body: JSON.stringify({ tecnologia: editando.valor.trim() }),
      });
      setEditando(null);
      await carregarInteresses();
    } catch {
      setErro("Erro ao atualizar interesse.");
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
              <NavItem to="/interesses" $active>Interesses</NavItem>
              <NavItem to="/badges">Badges</NavItem>
              <NavItem to="/perfil">Perfil</NavItem>
            </Nav>
          </div>
          <SidebarFooter>
            <UserMiniCard>
              <Avatar>{userAvatar}</Avatar>
              <UserInfo>
                <strong>{userName}</strong>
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
              <PageLabel>Interesses</PageLabel>
              <h2>Suas tecnologias de interesse</h2>
            </TopbarContent>
          </Topbar>

          <Content>
            <Card>
              <CardTitle>Adicionar tecnologia</CardTitle>
              <InputRow>
                <Input
                  placeholder="Ex: React, Python, Node.js..."
                  value={novoInteresse}
                  onChange={e => setNovoInteresse(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && adicionarInteresse()}
                />
                <AddButton onClick={adicionarInteresse}>+ Adicionar</AddButton>
              </InputRow>
              {erro && <ErrorMsg>{erro}</ErrorMsg>}
            </Card>

            <Card>
              <CardTitle>Meus interesses ({interesses.length})</CardTitle>
              {loading ? (
                <EmptyMsg>Carregando...</EmptyMsg>
              ) : interesses.length === 0 ? (
                <EmptyMsg>Nenhum interesse cadastrado ainda. Adicione acima!</EmptyMsg>
              ) : (
                <TagList>
                  {interesses.map(i => (
                    <Tag key={i.id}>
                      {editando?.id === i.id ? (
                        <>
                          <Input
                            style={{ width: "120px", padding: "4px 8px" }}
                            value={editando.valor}
                            onChange={e => setEditando({ ...editando, valor: e.target.value })}
                            onKeyDown={e => e.key === "Enter" && salvarEdicao(i.id)}
                            autoFocus
                          />
                          <AddButton style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => salvarEdicao(i.id)}>✓</AddButton>
                          <RemoveBtn onClick={() => setEditando(null)}>✕</RemoveBtn>
                        </>
                      ) : (
                        <>
                          <span>{i.tecnologia}</span>
                          <button onClick={() => setEditando({ id: i.id, valor: i.tecnologia })} style={{ background:"none", border:"none", color:"#94a3b8", cursor:"pointer", fontSize:"12px" }}>✎</button>
                          <RemoveBtn onClick={() => removerInteresse(i.id)}>✕</RemoveBtn>
                        </>
                      )}
                    </Tag>
                  ))}
                </TagList>
              )}
            </Card>
          </Content>
        </Main>
      </Layout>
    </Container>
  );
}
