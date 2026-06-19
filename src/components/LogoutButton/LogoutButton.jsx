import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useAuth } from "../../contexts/AuthContext.jsx";

const FloatingButton = styled.button`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  border-radius: 14px;
  background: rgba(16, 24, 39, 0.78);
  backdrop-filter: blur(10px);
  color: #cbd5f5;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease,
    color 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    border-color: rgba(248, 113, 113, 0.5);
    background: rgba(248, 113, 113, 0.12);
    color: #fca5a5;
  }

  &:focus-visible {
    outline: 3px solid rgba(167, 139, 250, 0.35);
    outline-offset: 2px;
  }
`;

export default function LogoutButton() {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  // Só mostra o botão quando há um usuário autenticado.
  if (!isAuthenticated) {
    return null;
  }

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <FloatingButton type="button" onClick={handleLogout}>
      ⏻ Sair
    </FloatingButton>
  );
}
