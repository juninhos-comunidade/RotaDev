import styled from "styled-components";
import { Link } from "react-router-dom";

export const Container = styled.main`
  width: 100%;
  min-height: 100vh;
  background:
    radial-gradient(circle at top left, rgba(124, 58, 237, 0.24), transparent 34%),
    radial-gradient(circle at bottom right, rgba(34, 197, 94, 0.12), transparent 28%),
    #070b14;
  color: #f8fafc;
`;

export const Layout = styled.div`
  width: 100%;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 280px 1fr;

  @media (max-width: 1020px) {
    grid-template-columns: 1fr;
  }
`;

export const Sidebar = styled.aside`
  height: 100vh;
  padding: 28px;
  border-right: 1px solid rgba(148, 163, 184, 0.12);
  background: rgba(7, 11, 20, 0.74);
  backdrop-filter: blur(18px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: sticky;
  top: 0;

  @media (max-width: 1020px) {
    min-height: auto;
    position: static;
    border-right: none;
    border-bottom: 1px solid rgba(148, 163, 184, 0.12);
    gap: 24px;
  }
`;

export const Logo = styled(Link)`
  display: inline-block;
  color: #ffffff;
  font-size: 24px;
  font-weight: 900;
  letter-spacing: -0.04em;
  text-decoration: none;
  margin-bottom: 42px;

  &::after {
    content: ".";
    color: #7c3aed;
  }
`;

export const Nav = styled.nav`
  display: grid;
  gap: 8px;

  @media (max-width: 1020px) {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    overflow-x: auto;
  }

  @media (max-width: 720px) {
    grid-template-columns: repeat(5, 160px);
  }
`;

export const NavItem = styled(Link)`
  min-height: 46px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 14px;
  text-decoration: none;
  color: ${({ $active }) => ($active ? "#ffffff" : "#94a3b8")};
  background: ${({ $active }) =>
    $active ? "rgba(124, 58, 237, 0.18)" : "transparent"};
  border: 1px solid
    ${({ $active }) =>
      $active ? "rgba(124, 58, 237, 0.34)" : "transparent"};
  font-size: 14px;
  font-weight: 800;
  transition:
    background 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.04);
    border-color: rgba(148, 163, 184, 0.12);
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.35);
    outline-offset: 3px;
  }
`;

export const SidebarFooter = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 1020px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    width: 100%;
    border-top: 1px solid rgba(148, 163, 184, 0.12);
    padding-top: 16px;
  }
`;

export const LogoutButton = styled.button`
  margin-top: 8px;
  width: 100%;
  padding: 9px 16px;
  background: transparent;
  border: 1px solid rgba(248, 113, 113, 0.25);
  border-radius: 10px;
  color: #fca5a5;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  &:hover {
    background: rgba(248, 113, 113, 0.12);
    border-color: rgba(248, 113, 113, 0.5);
  }

  @media (max-width: 1020px) {
    margin-top: 0;
    width: auto;
    white-space: nowrap;
  }
`;

export const UserMiniCard = styled.div`
  padding: 14px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 18px;
  background: rgba(16, 24, 39, 0.58);
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 1020px) {
    padding: 8px 12px;
    border: none;
    background: transparent;
  }
`;

export const Avatar = styled.div`
  width: 42px;
  height: 42px;
  min-width: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: linear-gradient(135deg, #7c3aed, #22c55e);
  color: #ffffff;
  font-size: 15px;
  font-weight: 900;
`;

export const UserInfo = styled.div`
  overflow: hidden;

  strong {
    display: block;
    color: #ffffff;
    font-size: 14px;
    font-weight: 800;
    margin-bottom: 3px;
  }

  span {
    display: block;
    color: #94a3b8;
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    @media (max-width: 600px) {
      display: none;
    }
  }
`;

export const Main = styled.section`
  width: 100%;
  padding: 28px;

  @media (max-width: 520px) {
    padding: 20px;
  }
`;

export const Topbar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 22px;

  @media (max-width: 520px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const TopbarContent = styled.div`
  h2 {
    color: #ffffff;
    font-size: 24px;
    line-height: 1.1;
    letter-spacing: -0.04em;
  }
`;

export const PageLabel = styled.span`
  display: block;
  color: #a78bfa;
  font-size: 13px;
  font-weight: 800;
  margin-bottom: 6px;
`;

export const TopbarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const IconButton = styled.button`
  width: 44px;
  height: 44px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 14px;
  background: rgba(16, 24, 39, 0.72);
  color: #ffffff;
  cursor: pointer;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    background 0.25s ease;

  &:hover {
    transform: translateY(-1px);
    border-color: rgba(167, 139, 250, 0.5);
    background: rgba(124, 58, 237, 0.12);
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.35);
    outline-offset: 3px;
  }
`;

export const WelcomeCard = styled.section`
  width: 100%;
  padding: 32px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 28px;
  background:
    linear-gradient(135deg, rgba(124, 58, 237, 0.18), rgba(16, 24, 39, 0.88)),
    rgba(16, 24, 39, 0.82);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(18px);
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 24px;
  align-items: end;
  margin-bottom: 20px;

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 520px) {
    padding: 22px;
    border-radius: 22px;
  }
`;

export const WelcomeContent = styled.div`
  max-width: 720px;
`;

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 8px 12px;
  border: 1px solid rgba(124, 58, 237, 0.45);
  border-radius: 999px;
  background: rgba(124, 58, 237, 0.12);
  color: #c4b5fd;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 18px;
`;

export const Title = styled.h1`
  max-width: 740px;
  font-size: clamp(34px, 5vw, 58px);
  line-height: 0.98;
  letter-spacing: -0.06em;
  color: #ffffff;
  margin-bottom: 16px;
`;

export const Subtitle = styled.p`
  max-width: 650px;
  font-size: 16px;
  line-height: 1.7;
  color: #94a3b8;
  margin-bottom: 24px;
`;

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

export const PrimaryLink = styled(Link)`
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 22px;
  border-radius: 999px;
  background: #7c3aed;
  color: #ffffff;
  font-size: 14px;
  font-weight: 900;
  text-decoration: none;
  transition:
    transform 0.25s ease,
    background 0.25s ease,
    box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-1px);
    background: #8b5cf6;
    box-shadow: 0 14px 34px rgba(124, 58, 237, 0.32);
  }

  &:active {
    transform: translateY(0);
    background: #6d28d9;
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.38);
    outline-offset: 3px;
  }
`;

export const SecondaryLink = styled(Link)`
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 18px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.42);
  color: #cbd5e1;
  font-size: 14px;
  font-weight: 800;
  text-decoration: none;
  transition:
    border-color 0.25s ease,
    color 0.25s ease,
    background 0.25s ease;

  &:hover {
    border-color: rgba(167, 139, 250, 0.55);
    background: rgba(255, 255, 255, 0.04);
    color: #ffffff;
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.35);
    outline-offset: 3px;
  }
`;

export const ProgressBox = styled.div`
  width: 100%;
  padding: 22px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 22px;
  background: rgba(7, 11, 20, 0.38);

  p {
    color: #94a3b8;
    font-size: 14px;
    line-height: 1.6;
    margin-top: 14px;
  }

  strong {
    color: #ffffff;
  }
`;

export const ProgressTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #94a3b8;
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 10px;

  strong {
    color: #22c55e;
  }
`;

export const ProgressBar = styled.div`
  width: 100%;
  height: 10px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.14);
  overflow: hidden;
`;

export const ProgressFill = styled.div`
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #7c3aed, #22c55e);
  transition: width 0.35s ease;
`;

export const StatsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 20px;

  @media (max-width: 920px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  padding: 20px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 22px;
  background: rgba(16, 24, 39, 0.62);
`;

export const StatValue = styled.strong`
  display: block;
  color: #ffffff;
  font-size: 28px;
  line-height: 1;
  letter-spacing: -0.05em;
  margin-bottom: 8px;
`;

export const StatLabel = styled.span`
  display: block;
  color: #94a3b8;
  font-size: 13px;
  line-height: 1.5;
  font-weight: 700;
`;

export const DashboardGrid = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 20px;
  align-items: flex-start;

  @media (max-width: 1120px) {
    grid-template-columns: 1fr;
  }
`;

export const MainColumn = styled.div`
  display: grid;
  gap: 20px;
`;

export const SideColumn = styled.aside`
  display: grid;
  gap: 20px;
`;

export const SectionHeader = styled.header`
  margin-bottom: 18px;
`;

export const SectionTitle = styled.h2`
  color: #ffffff;
  font-size: 22px;
  line-height: 1.1;
  letter-spacing: -0.04em;
  margin-bottom: 8px;
`;

export const SectionDescription = styled.p`
  color: #94a3b8;
  font-size: 14px;
  line-height: 1.6;
`;

export const TrailCard = styled.article`
  padding: 24px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 26px;
  background: rgba(16, 24, 39, 0.72);

  @media (max-width: 520px) {
    padding: 20px;
  }
`;

export const TrailHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 18px;
  margin-bottom: 20px;

  @media (max-width: 760px) {
    flex-direction: column;
  }
`;

export const TrailInfo = styled.div`
  min-width: 0;
`;

export const TrailTitle = styled.h3`
  color: #ffffff;
  font-size: 22px;
`;

export const TrailDescription = styled.p`
  color: #94a3b8;
  font-size: 13px;
  line-height: 1.6;

  strong {
    color: #cbd5e1;
  }
`;

export const StepsList = styled.div`
  display: grid;
  gap: 12px;
`;

export const StepItem = styled.div`
  display: grid;
  grid-template-columns: 42px 1fr auto;
  gap: 14px;
  align-items: center;
  padding: 16px;
  border: 1px solid
    ${({ $completed }) =>
      $completed ? "rgba(34, 197, 94, 0.24)" : "rgba(148, 163, 184, 0.12)"};
  border-radius: 20px;
  background: ${({ $completed }) =>
    $completed ? "rgba(34, 197, 94, 0.06)" : "rgba(15, 23, 42, 0.48)"};

  @media (max-width: 720px) {
    grid-template-columns: 42px 1fr;
  }
`;

export const StepStatus = styled.span`
  width: 42px;
  height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: ${({ $completed }) =>
    $completed ? "rgba(34, 197, 94, 0.16)" : "rgba(124, 58, 237, 0.16)"};
  color: ${({ $completed }) => ($completed ? "#86efac" : "#c4b5fd")};
  font-size: 14px;
  font-weight: 900;
`;

export const StepContent = styled.div`
  min-width: 0;
`;

export const StepTitle = styled.h3`
  color: #ffffff;
  font-size: 15px;
  font-weight: 800;
  margin-bottom: 5px;
`;

export const StepMeta = styled.p`
  color: #94a3b8;
  font-size: 13px;
  line-height: 1.5;
`;

export const StepButton = styled.button`
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid
    ${({ $completed }) =>
      $completed ? "rgba(34, 197, 94, 0.22)" : "rgba(124, 58, 237, 0.34)"};
  border-radius: 999px;
  background: ${({ $completed }) =>
    $completed ? "rgba(34, 197, 94, 0.08)" : "rgba(124, 58, 237, 0.14)"};
  color: ${({ $completed }) => ($completed ? "#86efac" : "#ddd6fe")};
  font-size: 12px;
  font-weight: 900;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    background 0.25s ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    border-color: rgba(167, 139, 250, 0.65);
    background: rgba(124, 58, 237, 0.22);
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.35);
    outline-offset: 3px;
  }

  @media (max-width: 720px) {
    grid-column: 2 / -1;
    justify-self: flex-start;
  }
`;

export const InfoCard = styled.article`
  padding: 22px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 24px;
  background: rgba(16, 24, 39, 0.62);
`;

export const InterestList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const InterestTag = styled.span`
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(124, 58, 237, 0.14);
  color: #ddd6fe;
  font-size: 12px;
  font-weight: 800;
`;

export const BadgeGrid = styled.div`
  display: grid;
  gap: 10px;
`;

export const BadgeItem = styled.div`
  display: flex;
  gap: 12px;
  padding: 14px;
  border: 1px solid
    ${({ $earned }) =>
      $earned ? "rgba(34, 197, 94, 0.24)" : "rgba(148, 163, 184, 0.1)"};
  border-radius: 18px;
  background: ${({ $earned }) =>
    $earned ? "rgba(34, 197, 94, 0.06)" : "rgba(15, 23, 42, 0.42)"};
  opacity: ${({ $earned }) => ($earned ? "1" : "0.48")};
`;

export const BadgeIcon = styled.div`
  width: 40px;
  height: 40px;
  min-width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.08);
  font-size: 20px;
`;

export const BadgeContent = styled.div``;

export const BadgeTitle = styled.strong`
  display: block;
  color: #ffffff;
  font-size: 14px;
  margin-bottom: 4px;
`;

export const BadgeText = styled.span`
  display: block;
  color: #94a3b8;
  font-size: 12px;
  line-height: 1.5;
`;

export const ProjectCard = styled.div`
  padding: 18px;
  border: 1px solid rgba(148, 163, 184, 0.12);
  border-radius: 20px;
  background: rgba(15, 23, 42, 0.48);

  & + & {
    margin-top: 12px;
  }
`;

export const ProjectTop = styled.div`
  margin-bottom: 10px;

  span {
    display: inline-flex;
    padding: 6px 10px;
    border-radius: 999px;
    background: rgba(34, 197, 94, 0.08);
    color: #86efac;
    font-size: 11px;
    font-weight: 900;
  }
`;

export const ProjectTitle = styled.h3`
  color: #ffffff;
  font-size: 16px;
  font-weight: 900;
  margin-bottom: 6px;
`;

export const ProjectText = styled.p`
  color: #94a3b8;
  font-size: 13px;
  line-height: 1.6;
`;

export const Tabs = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  padding: 6px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 16px;
  background: rgba(15, 23, 42, 0.5);
`;

export const TabButton = styled.button`
  flex: 1;
  padding: 11px 14px;
  border: none;
  border-radius: 12px;
  background: ${({ $active }) =>
    $active ? "rgba(124, 58, 237, 0.22)" : "transparent"};
  color: ${({ $active }) => ($active ? "#ffffff" : "#94a3b8")};
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease;

  &:hover {
    color: #ffffff;
  }
`;

export const ProjectsWrapper = styled.div`
  display: grid;
  gap: 14px;
`;

export const ProjectDetailCard = styled.article`
  padding: 20px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 20px;
  background: rgba(15, 23, 42, 0.5);
`;

export const ProjectDetailTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
`;

export const ProjectDetailTitle = styled.h3`
  color: #ffffff;
  font-size: 18px;
  font-weight: 900;
  letter-spacing: -0.02em;
`;

export const DifficultyBadge = styled.span`
  flex-shrink: 0;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(124, 58, 237, 0.16);
  color: #ddd6fe;
  font-size: 11px;
  font-weight: 900;
  text-transform: capitalize;
`;

export const ProjectDesc = styled.p`
  color: #cbd5e1;
  font-size: 13px;
  line-height: 1.6;
  margin-bottom: 12px;
`;

export const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
`;

export const TechChip = styled.span`
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(34, 197, 94, 0.1);
  color: #bbf7d0;
  font-size: 11px;
  font-weight: 800;
`;

export const ProjectBlock = styled.div`
  margin-top: 12px;
`;

export const BlockLabel = styled.h4`
  color: #a7f3d0;
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 6px;
`;

export const BulletList = styled.ul`
  list-style: none;
  display: grid;
  gap: 5px;
  margin: 0;
  padding: 0;
`;

export const Bullet = styled.li`
  position: relative;
  padding-left: 18px;
  color: #cbd5e1;
  font-size: 13px;
  line-height: 1.5;

  &::before {
    content: "▹";
    position: absolute;
    left: 0;
    color: #7c3aed;
  }
`;

export const StepList = styled.ol`
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 6px;

  li {
    color: #e2e8f0;
    font-size: 13px;
    line-height: 1.5;

    &::marker {
      color: #a78bfa;
      font-weight: 900;
    }
  }
`;

export const BonusBlock = styled.div`
  margin-top: 12px;
  padding: 10px 12px;
  border-left: 3px solid rgba(124, 58, 237, 0.5);
  border-radius: 6px;
  background: rgba(124, 58, 237, 0.07);
`;

export const QuickActions = styled.div`
  display: grid;
  gap: 10px;
`;

export const QuickAction = styled(Link)`
  min-height: 44px;
  display: flex;
  align-items: center;
  padding: 0 14px;
  border: 1px solid rgba(148, 163, 184, 0.12);
  border-radius: 14px;
  background: rgba(15, 23, 42, 0.42);
  color: #cbd5e1;
  text-decoration: none;
  font-size: 13px;
  font-weight: 800;
  transition:
    border-color 0.25s ease,
    color 0.25s ease,
    background 0.25s ease;

  &:hover {
    border-color: rgba(167, 139, 250, 0.55);
    background: rgba(124, 58, 237, 0.12);
    color: #ffffff;
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.35);
    outline-offset: 3px;
  }
`;

export const Toast = styled.div`
  position: fixed;
  top: 22px;
  right: 22px;
  z-index: 20;
  max-width: 360px;
  padding: 14px 14px 14px 16px;
  border: 1px solid rgba(34, 197, 94, 0.26);
  border-radius: 18px;
  background: rgba(16, 24, 39, 0.94);
  color: #bbf7d0;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(18px);
  display: flex;
  align-items: center;
  gap: 14px;

  span {
    font-size: 13px;
    line-height: 1.5;
    font-weight: 800;
  }

  button {
    border: none;
    background: rgba(255, 255, 255, 0.06);
    color: #ffffff;
    border-radius: 999px;
    padding: 7px 10px;
    font-size: 12px;
    font-weight: 800;
    cursor: pointer;
  }

  @media (max-width: 520px) {
    top: 14px;
    right: 14px;
    left: 14px;
    max-width: none;
  }
`;

export const EmptyText = styled.p`
  margin-top: 14px;
  padding: 14px;
  border-radius: 16px;
  background: rgba(34, 197, 94, 0.06);
  color: #bbf7d0;
  font-size: 13px;
  line-height: 1.6;
`;

export const TrailListContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
`;

export const TrailSelectorCard = styled.button`
  text-align: left;
  background: ${({ $active }) => $active ? "rgba(124, 58, 237, 0.16)" : "rgba(16, 24, 39, 0.58)"};
  border: 1px solid ${({ $active }) => $active ? "rgba(124, 58, 237, 0.45)" : "rgba(148, 163, 184, 0.12)"};
  border-radius: 20px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(12px);
  position: relative;
  overflow: hidden;
  width: 100%;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 4px;
    height: 100%;
    background: #7c3aed;
    opacity: ${({ $active }) => $active ? 1 : 0};
    transition: opacity 0.2s ease;
  }

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(124, 58, 237, 0.4);
    background: rgba(124, 58, 237, 0.08);
    box-shadow: 0 10px 20px -10px rgba(124, 58, 237, 0.25);
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.35);
    outline-offset: 2px;
  }
`;

export const TrailSelectorTitle = styled.h3`
  color: #ffffff;
  font-size: 16px;
  font-weight: 800;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const TrailSelectorStatus = styled.span`
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 4px 8px;
  border-radius: 8px;
  background: ${({ $active }) => $active ? "rgba(34, 197, 94, 0.16)" : "rgba(148, 163, 184, 0.12)"};
  color: ${({ $active }) => $active ? "#4ade80" : "#94a3b8"};
  display: inline-block;
  margin-bottom: 12px;
`;

export const TrailSelectorMeta = styled.span`
  display: block;
  font-size: 12px;
  color: #94a3b8;
`;