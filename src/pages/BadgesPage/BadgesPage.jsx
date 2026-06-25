import { useEffect, useState } from "react";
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

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
`;

const BadgeCard = styled.div`
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(148,163,184,0.12);
  border-radius: 16px;
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
  opacity: ${({ $earned }) => $earned ? 1 : 0.4};
  transition: opacity 0.2s;
`;

const BadgeEmoji = styled.div`
  font-size: 40px;
  line-height: 1;
`;

const BadgeName = styled.div`
  font-size: 15px;
  font-weight: 700;
  color: #f1f5f9;
`;

const BadgeDesc = styled.div`
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.5;
`;

const EarnedLabel = styled.div`
  font-size: 11px;
  font-weight: 600;
  color: #4ade80;
  background: rgba(74,222,128,0.12);
  border-radius: 20px;
  padding: 3px 10px;
`;

const LockedLabel = styled.div`
  font-size: 11px;
  color: #64748b;
`;

const ALL_BADGES = [
  { code: "first_route",    emoji: "🗺️",  name: "Primeira Rota",    desc: "Gerou sua primeira trilha de estudos." },
  { code: "first_step",     emoji: "🏁",  name: "Primeiro Passo",   desc: "Concluiu o primeiro módulo da trilha." },
  { code: "five_steps",     emoji: "🔥",  name: "Dev Constante",    desc: "Concluiu 5 módulos no total." },
  { code: "trail_completed",emoji: "🏆",  name: "Rota Finalizada",  desc: "Completou 100% de uma trilha." },
];

export default function BadgesPage() {
  const { user: authUser, logout } = useAuth();
  const navigate = useNavigate();

  const userName = authUser?.user_metadata?.display_name || authUser?.email?.split("@")[0] || "Dev";
  const userAvatar = userName.charAt(0).toUpperCase();

  const [earnedCodes, setEarnedCodes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const res = await fetch(`${API_BASE_URL}/trails/me`, {
          headers: { Authorization: `Bearer ${session?.access_token}` },
        });
        const data = await res.json();
        const badges = data.badges || [];
        setEarnedCodes(badges.map(b => b.badge_code || b.code));
      } catch {
        
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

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
              <NavItem to="/badges" $active>Badges</NavItem>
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
              <PageLabel>Badges</PageLabel>
              <h2>Suas conquistas</h2>
            </TopbarContent>
          </Topbar>

          <Content>
            {loading ? (
              <p style={{ color: "#64748b" }}>Carregando badges...</p>
            ) : (
              <Grid>
                {ALL_BADGES.map(badge => {
                  const earned = earnedCodes.includes(badge.code);
                  return (
                    <BadgeCard key={badge.code} $earned={earned}>
                      <BadgeEmoji>{badge.emoji}</BadgeEmoji>
                      <BadgeName>{badge.name}</BadgeName>
                      <BadgeDesc>{badge.desc}</BadgeDesc>
                      {earned
                        ? <EarnedLabel>✓ Conquistado</EarnedLabel>
                        : <LockedLabel>🔒 Bloqueado</LockedLabel>
                      }
                    </BadgeCard>
                  );
                })}
              </Grid>
            )}
          </Content>
        </Main>
      </Layout>
    </Container>
  );
}
