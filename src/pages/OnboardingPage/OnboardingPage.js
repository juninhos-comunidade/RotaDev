import styled from "styled-components";

export const Container = styled.main`
  width: 100%;
  min-height: 100vh;
  background:
    radial-gradient(circle at top left, rgba(124, 58, 237, 0.24), transparent 34%),
    radial-gradient(circle at bottom right, rgba(34, 197, 94, 0.12), transparent 28%),
    #070b14;
  color: #f8fafc;
  padding: 32px;
`;

export const Content = styled.section`
  width: 100%;
  max-width: 1180px;
  min-height: calc(100vh - 64px);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 32px;
  align-items: center;

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  @media (max-width: 520px) {
    gap: 20px;
  }
`;

export const LeftPanel = styled.aside`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const RightPanel = styled.div`
  width: 100%;
`;

export const Logo = styled.div`
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.04em;
  color: #ffffff;
  margin-bottom: 48px;

  &::after {
    content: ".";
    color: #7c3aed;
  }

  @media (max-width: 920px) {
    margin-bottom: 28px;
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
  font-weight: 600;
  margin-bottom: 20px;
`;

export const Title = styled.h1`
  max-width: 520px;
  font-size: clamp(36px, 5vw, 64px);
  line-height: 0.95;
  letter-spacing: -0.06em;
  color: #ffffff;
  margin-bottom: 20px;
`;

export const Subtitle = styled.p`
  max-width: 520px;
  font-size: 17px;
  line-height: 1.7;
  color: #94a3b8;
  margin-bottom: 32px;
`;

export const ProgressWrapper = styled.div`
  width: 100%;
  margin-bottom: 18px;
`;

export const ProgressTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #94a3b8;
  font-size: 14px;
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

export const QuestionCard = styled.div`
  width: 100%;
  padding: 32px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 28px;
  background: rgba(16, 24, 39, 0.82);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(18px);

  @media (max-width: 520px) {
    padding: 22px;
    border-radius: 22px;
  }
`;

export const QuestionHeader = styled.header`
  margin-bottom: 26px;
`;

export const StepLabel = styled.span`
  display: inline-block;
  font-size: 13px;
  font-weight: 700;
  color: #a78bfa;
  margin-bottom: 12px;
`;

export const QuestionTitle = styled.h2`
  font-size: clamp(26px, 4vw, 40px);
  line-height: 1.05;
  letter-spacing: -0.04em;
  color: #ffffff;
  margin-bottom: 12px;
`;

export const QuestionSubtitle = styled.p`
  max-width: 660px;
  font-size: 16px;
  line-height: 1.6;
  color: #94a3b8;
`;

export const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

export const OptionButton = styled.button`
  width: 100%;
  min-height: 116px;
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
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 6px;
`;

export const OptionDescription = styled.span`
  display: block;
  font-size: 13px;
  line-height: 1.5;
  color: #94a3b8;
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
  font-size: 13px;
  line-height: 1.5;
  color: #94a3b8;
  margin-top: 14px;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 28px;

  @media (max-width: 520px) {
    flex-direction: column-reverse;
    align-items: stretch;
  }
`;

export const BackButton = styled.button`
  height: 48px;
  padding: 0 20px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  background: transparent;
  color: #cbd5e1;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition:
    border-color 0.25s ease,
    color 0.25s ease,
    background 0.25s ease;

  &:hover:not(:disabled) {
    border-color: rgba(148, 163, 184, 0.45);
    background: rgba(255, 255, 255, 0.04);
    color: #ffffff;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.35);
    outline-offset: 3px;
  }
`;

export const NextButton = styled.button`
  height: 48px;
  padding: 0 24px;
  border-radius: 999px;
  border: none;
  background: #7c3aed;
  color: #ffffff;
  font-size: 14px;
  font-weight: 800;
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

export const SummaryCard = styled.div`
  width: 100%;
  max-width: 520px;
  padding: 22px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 24px;
  background: rgba(16, 24, 39, 0.58);
`;

export const SummaryTitle = styled.h3`
  font-size: 15px;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 14px;
`;

export const SummaryList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const SummaryItem = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 8px 10px;
  border-radius: 999px;
  background: rgba(124, 58, 237, 0.14);
  color: #ddd6fe;
  font-size: 12px;
  font-weight: 700;
`;

export const SummaryEmpty = styled.p`
  font-size: 14px;
  line-height: 1.5;
  color: #64748b;
`;