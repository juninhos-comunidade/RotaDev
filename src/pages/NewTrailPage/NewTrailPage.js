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

export const HeroCard = styled.section`
  width: 100%;
  padding: 32px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 28px;
  background:
    linear-gradient(135deg, rgba(124, 58, 237, 0.18), rgba(16, 24, 39, 0.88)),
    rgba(16, 24, 39, 0.82);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(18px);
  margin-bottom: 20px;

  @media (max-width: 520px) {
    padding: 22px;
    border-radius: 22px;
  }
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
  max-width: 820px;
  font-size: clamp(34px, 5vw, 58px);
  line-height: 0.98;
  letter-spacing: -0.06em;
  color: #ffffff;
  margin-bottom: 16px;
`;

export const Subtitle = styled.p`
  max-width: 720px;
  font-size: 16px;
  line-height: 1.7;
  color: #94a3b8;
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px;
  gap: 20px;
  align-items: flex-start;

  @media (max-width: 1120px) {
    grid-template-columns: 1fr;
  }
`;

export const FormColumn = styled.div`
  display: grid;
  gap: 20px;
`;

export const SideColumn = styled.aside`
  display: grid;
  gap: 20px;
  position: sticky;
  top: 28px;

  @media (max-width: 1120px) {
    position: static;
  }
`;

export const SectionCard = styled.section`
  padding: 24px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 26px;
  background: rgba(16, 24, 39, 0.72);

  @media (max-width: 520px) {
    padding: 20px;
  }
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

export const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const OptionButton = styled.button`
  width: 100%;
  min-height: 118px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 18px;
  border-radius: 20px;
  border: 1px solid
    ${({ $selected }) =>
      $selected ? "rgba(124, 58, 237, 0.95)" : "rgba(148, 163, 184, 0.16)"};
  background: ${({ $selected }) =>
    $selected
      ? "linear-gradient(135deg, rgba(124, 58, 237, 0.28), rgba(34, 197, 94, 0.08))"
      : "rgba(15, 23, 42, 0.72)"};
  color: #ffffff;
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    background 0.25s ease,
    box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(167, 139, 250, 0.8);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.22);
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.35);
    outline-offset: 3px;
  }
`;

export const OptionIcon = styled.span`
  width: 42px;
  height: 42px;
  min-width: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.08);
  font-size: 22px;
`;

export const OptionContent = styled.span`
  display: block;
`;

export const OptionTitle = styled.strong`
  display: block;
  font-size: 16px;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 6px;
`;

export const OptionDescription = styled.span`
  display: block;
  font-size: 13px;
  line-height: 1.5;
  color: #94a3b8;
`;

export const TagsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

export const TagButton = styled.button`
  min-height: 42px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid
    ${({ $selected }) =>
      $selected ? "rgba(124, 58, 237, 0.95)" : "rgba(148, 163, 184, 0.16)"};
  background: ${({ $selected }) =>
    $selected ? "rgba(124, 58, 237, 0.2)" : "rgba(15, 23, 42, 0.72)"};
  color: ${({ $selected }) => ($selected ? "#ddd6fe" : "#cbd5e1")};
  font-size: 13px;
  font-weight: 900;
  cursor: pointer;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    background 0.25s ease,
    color 0.25s ease;

  &:hover {
    transform: translateY(-1px);
    border-color: rgba(167, 139, 250, 0.72);
    color: #ffffff;
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.35);
    outline-offset: 3px;
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  resize: vertical;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 20px;
  background: rgba(15, 23, 42, 0.72);
  color: #ffffff;
  padding: 18px;
  font-size: 15px;
  line-height: 1.6;
  font-family: inherit;
  outline: none;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;

  &::placeholder {
    color: #64748b;
  }

  &:focus {
    border-color: rgba(124, 58, 237, 0.95);
    box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.14);
  }
`;

export const HelperText = styled.p`
  color: #94a3b8;
  font-size: 13px;
  line-height: 1.5;
  margin-top: 12px;
`;

export const ErrorMessage = styled.p`
  padding: 12px 14px;
  border: 1px solid rgba(248, 113, 113, 0.22);
  border-radius: 14px;
  background: rgba(248, 113, 113, 0.08);
  color: #fecaca;
  font-size: 13px;
  line-height: 1.5;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;

  @media (max-width: 520px) {
    flex-direction: column-reverse;
    align-items: stretch;
  }
`;

export const SecondaryButton = styled.button`
  min-height: 48px;
  padding: 0 18px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.42);
  color: #cbd5e1;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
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

export const GenerateButton = styled.button`
  min-height: 48px;
  padding: 0 24px;
  border: none;
  border-radius: 999px;
  background: #7c3aed;
  color: #ffffff;
  font-size: 14px;
  font-weight: 900;
  cursor: pointer;
  transition:
    transform 0.25s ease,
    background 0.25s ease,
    box-shadow 0.25s ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    background: #8b5cf6;
    box-shadow: 0 14px 34px rgba(124, 58, 237, 0.32);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
    background: #6d28d9;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.38);
    outline-offset: 3px;
  }
`;

export const SummaryCard = styled.aside`
  padding: 22px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 24px;
  background: rgba(16, 24, 39, 0.62);
`;

export const SummaryTitle = styled.h3`
  color: #ffffff;
  font-size: 18px;
  line-height: 1.2;
  letter-spacing: -0.04em;
  margin-bottom: 14px;
`;

export const SummaryList = styled.div`
  display: grid;
  gap: 10px;
`;

export const SummaryItem = styled.p`
  padding: 12px;
  border-radius: 16px;
  background: rgba(15, 23, 42, 0.5);
  color: #94a3b8;
  font-size: 13px;
  line-height: 1.5;

  strong {
    color: #ffffff;
  }
`;

export const SummaryEmpty = styled.p`
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
`;

export const LoadingCard = styled.div`
  padding: 24px;
  border: 1px solid rgba(124, 58, 237, 0.24);
  border-radius: 24px;
  background: rgba(124, 58, 237, 0.08);
`;

export const LoadingIcon = styled.div`
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  background: rgba(124, 58, 237, 0.16);
  font-size: 24px;
  margin-bottom: 14px;
`;

export const LoadingTitle = styled.h3`
  color: #ffffff;
  font-size: 18px;
  margin-bottom: 8px;
`;

export const LoadingText = styled.p`
  color: #94a3b8;
  font-size: 14px;
  line-height: 1.6;
`;

export const PreviewCard = styled.article`
  padding: 22px;
  border: 1px solid rgba(34, 197, 94, 0.2);
  border-radius: 24px;
  background: rgba(34, 197, 94, 0.06);
`;

export const PreviewHeader = styled.header`
  margin-bottom: 18px;
`;

export const PreviewTitle = styled.h3`
  color: #ffffff;
  font-size: 24px;
  line-height: 1.1;
  letter-spacing: -0.04em;
  margin-bottom: 10px;
`;

export const PreviewText = styled.p`
  color: #94a3b8;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 14px;
`;

export const PreviewMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  span {
    padding: 7px 10px;
    border-radius: 999px;
    background: rgba(34, 197, 94, 0.1);
    color: #bbf7d0;
    font-size: 12px;
    font-weight: 900;
  }
`;

export const ModulesList = styled.div`
  display: grid;
  gap: 10px;
`;

export const ModuleItem = styled.div`
  display: grid;
  grid-template-columns: 36px 1fr;
  gap: 12px;
  padding: 14px;
  border-radius: 18px;
  background: rgba(15, 23, 42, 0.5);
`;

export const ModuleNumber = styled.span`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: rgba(124, 58, 237, 0.18);
  color: #ddd6fe;
  font-size: 13px;
  font-weight: 900;
`;

export const ModuleContent = styled.div``;

export const ModuleTitle = styled.h4`
  color: #ffffff;
  font-size: 14px;
  font-weight: 900;
  margin-bottom: 5px;
`;

export const ModuleText = styled.p`
  color: #94a3b8;
  font-size: 12px;
  line-height: 1.5;
`;

export const PreviewActions = styled.div`
  display: grid;
  gap: 10px;
  margin-top: 16px;
`;

export const PrimaryLink = styled(Link)`
  min-height: 46px;
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 18px;
  border: none;
  border-radius: 999px;
  background: #7c3aed;
  color: #ffffff;
  font-size: 14px;
  font-weight: 900;
  text-decoration: none;
  cursor: pointer;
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

export const GeneratedByTag = styled.span`
  display: inline-block;
  margin-bottom: 10px;
  padding: 5px 10px;
  border-radius: 999px;
  background: ${({ $ai }) =>
    $ai ? "rgba(124, 58, 237, 0.18)" : "rgba(148, 163, 184, 0.16)"};
  color: ${({ $ai }) => ($ai ? "#ddd6fe" : "#cbd5e1")};
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.02em;
`;

export const ModuleGoal = styled.p`
  color: #e2e8f0;
  font-size: 12px;
  line-height: 1.5;
  margin: 4px 0 8px;

  strong {
    color: #a7f3d0;
    font-weight: 800;
  }
`;

export const TopicList = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0 0 8px;
  padding: 0;
`;

export const TopicTag = styled.li`
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(124, 58, 237, 0.12);
  color: #ddd6fe;
  font-size: 11px;
  font-weight: 700;
`;

export const ContentList = styled.ul`
  list-style: none;
  display: grid;
  gap: 5px;
  margin: 0 0 8px;
  padding: 0;
`;

export const ContentItem = styled.li`
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: #cbd5e1;

  span {
    padding: 2px 7px;
    border-radius: 6px;
    background: rgba(34, 197, 94, 0.12);
    color: #bbf7d0;
    font-size: 10px;
    font-weight: 800;
    text-transform: uppercase;
  }

  a {
    color: #93c5fd;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
`;

export const ModuleProject = styled.p`
  margin: 4px 0 0;
  padding: 8px 10px;
  border-left: 3px solid rgba(34, 197, 94, 0.5);
  border-radius: 6px;
  background: rgba(34, 197, 94, 0.07);
  color: #d1fae5;
  font-size: 12px;
  line-height: 1.5;

  strong {
    color: #6ee7b7;
    font-weight: 800;
  }
`;

export const FinalProjectCard = styled.div`
  margin-top: 14px;
  padding: 16px;
  border: 1px solid rgba(124, 58, 237, 0.3);
  border-radius: 18px;
  background: rgba(124, 58, 237, 0.08);

  h4 {
    color: #ffffff;
    font-size: 15px;
    font-weight: 900;
    margin-bottom: 6px;
  }

  p {
    color: #cbd5e1;
    font-size: 13px;
    line-height: 1.6;
  }
`;

export const FinalProjectLabel = styled.span`
  display: inline-block;
  margin-bottom: 8px;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(124, 58, 237, 0.2);
  color: #ddd6fe;
  font-size: 11px;
  font-weight: 900;
`;

export const SecondaryLink = styled(Link)`
  min-height: 46px;
  width: 100%;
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