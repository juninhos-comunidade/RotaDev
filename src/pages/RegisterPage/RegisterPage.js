// import styled from "styled-components";
// import { Link } from "react-router-dom";

// export const Container = styled.div`
//   display: flex;
//   height: 100vh; /* altura total da tela */
//   width: 100%;
//   font-family: Arial, sans-serif;
// `;

// export const LeftPanel = styled.div`
//   color: #ffffff;
//   flex: 1;
//   background: linear-gradient(
//     45deg,
//     #0d0b14 0%,
//     #382054 100%
//   ); /* cor visível para teste */
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   align-items: center;
//   padding: 40px;

//   h1 {
//     font-size: 20px;
//     text-align: center;
//     margin-bottom: 30px;
//   }

//   span {
//     width: 100%;
//     max-width: 300px;
//     text-align: end;
//     margin-top: 20px;
//     font-size: 14px;
//   }
// `;

// export const ToLogin = styled(Link)`
//   color: #ffffff;
//   text-decoration: none;
//   font-size: 14px;

//   &:hover {
//     text-decoration: underline;
//   }
// `;

// export const RightPanel = styled.div`
//   flex: 1;
//   background: url("./src/assets/image-login-page.jpg") no-repeat center center;
//   background-size: cover;
//   width: 100%;
//   min-height: 100vh;
//   display: flex;
//   justify-content: center;
//   align-items: center;
// `;

// export const Form = styled.form`
//   display: flex;
//   flex-direction: column;
//   gap: 20px;
//   width: 100%;
//   max-width: 300px;

//   input {
//     padding: 12px;
//     border-radius: 6px;
//     border: 1px solid #ccc;
//     font-size: 16px;
//     outline: none;
//   }
// `;

// export const Button = styled.button`
//   padding: 12px;
//   border-radius: 6px;
//   border: none;
//   background-color: #bf62f5;
//   color: white;
//   font-size: 16px;
//   cursor: pointer;
// `;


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
  padding: 32px;
`;

export const Content = styled.section`
  width: 100%;
  max-width: 1180px;
  min-height: calc(100vh - 64px);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 42px;
  align-items: center;

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  @media (max-width: 520px) {
    gap: 24px;
  }
`;

export const LeftPanel = styled.aside`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const RightPanel = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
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
  max-width: 560px;
  font-size: clamp(38px, 5vw, 68px);
  line-height: 0.95;
  letter-spacing: -0.06em;
  color: #ffffff;
  margin-bottom: 20px;
`;

export const Subtitle = styled.p`
  max-width: 540px;
  font-size: 17px;
  line-height: 1.7;
  color: #94a3b8;
  margin-bottom: 32px;
`;

export const FeatureList = styled.div`
  width: 100%;
  max-width: 520px;
  display: grid;
  gap: 12px;
  margin-bottom: 24px;
`;

export const FeatureItem = styled.div`
  padding: 16px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 18px;
  background: rgba(16, 24, 39, 0.44);

  strong {
    display: block;
    color: #ffffff;
    font-size: 15px;
    font-weight: 800;
    margin-bottom: 4px;
  }

  span {
    display: block;
    color: #94a3b8;
    font-size: 14px;
    line-height: 1.5;
  }
`;

export const HelperCard = styled.div`
  width: 100%;
  max-width: 520px;
  padding: 20px;
  border: 1px solid rgba(34, 197, 94, 0.18);
  border-radius: 22px;
  background: rgba(34, 197, 94, 0.06);
`;

export const HelperTitle = styled.h3`
  font-size: 15px;
  font-weight: 800;
  color: #bbf7d0;
  margin-bottom: 6px;
`;

export const HelperText = styled.p`
  font-size: 14px;
  line-height: 1.6;
  color: #94a3b8;
`;

export const RegisterCard = styled.div`
  width: 100%;
  max-width: 500px;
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

export const CardHeader = styled.header`
  margin-bottom: 24px;
`;

export const CardTitle = styled.h2`
  font-size: clamp(28px, 4vw, 40px);
  line-height: 1.05;
  letter-spacing: -0.04em;
  color: #ffffff;
  margin-bottom: 10px;
`;

export const CardSubtitle = styled.p`
  font-size: 15px;
  line-height: 1.6;
  color: #94a3b8;
`;

export const GoogleButton = styled.button`
  width: 100%;
  height: 52px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  color: #0f172a;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    background 0.25s ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    background: #ffffff;
    box-shadow: 0 14px 34px rgba(255, 255, 255, 0.12);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.38);
    outline-offset: 3px;
  }
`;

export const GoogleIcon = styled.span`
  width: 26px;
  height: 26px;
  min-width: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #ffffff;
  color: #7c3aed;
  font-size: 14px;
  font-weight: 900;
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.08);
`;

export const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px 0;

  &::before,
  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: rgba(148, 163, 184, 0.16);
  }

  span {
    color: #64748b;
    font-size: 13px;
    font-weight: 600;
  }
`;

export const Form = styled.form`
  display: grid;
  gap: 18px;
`;

export const FieldGroup = styled.div`
  display: grid;
  gap: 8px;
`;

export const Label = styled.label`
  color: #cbd5e1;
  font-size: 13px;
  font-weight: 700;
`;

export const InputWrapper = styled.div`
  width: 100%;
  min-height: 52px;
  display: flex;
  align-items: center;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 18px;
  background: rgba(15, 23, 42, 0.72);
  overflow: hidden;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;

  &:focus-within {
    border-color: rgba(124, 58, 237, 0.95);
    box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.14);
  }
`;

export const Input = styled.input`
  width: 100%;
  height: 52px;
  border: none;
  outline: none;
  background: transparent;
  color: #ffffff;
  padding: 0 16px;
  font-size: 15px;
  font-family: inherit;

  &::placeholder {
    color: #64748b;
  }
`;

export const PasswordToggle = styled.button`
  height: 100%;
  padding: 0 16px;
  border: none;
  border-left: 1px solid rgba(148, 163, 184, 0.12);
  background: transparent;
  color: #a78bfa;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;

  &:hover {
    color: #c4b5fd;
  }
`;

export const PasswordHint = styled.p`
  color: #64748b;
  font-size: 12px;
  line-height: 1.5;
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

export const SuccessMessage = styled.p`
  padding: 12px 14px;
  border: 1px solid rgba(34, 197, 94, 0.22);
  border-radius: 14px;
  background: rgba(34, 197, 94, 0.08);
  color: #bbf7d0;
  font-size: 13px;
  line-height: 1.5;
`;

export const TermsRow = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
`;

export const Checkbox = styled.input`
  width: 16px;
  height: 16px;
  min-width: 16px;
  margin-top: 3px;
  accent-color: #7c3aed;
`;

export const TermsText = styled.span`
  color: #94a3b8;
  font-size: 13px;
  line-height: 1.6;
`;

export const TermsLink = styled(Link)`
  color: #a78bfa;
  font-weight: 800;
  text-decoration: none;
  transition: color 0.25s ease;

  &:hover {
    color: #c4b5fd;
  }

  &:focus {
    outline: 3px solid rgba(167, 139, 250, 0.35);
    outline-offset: 3px;
    border-radius: 8px;
  }
`;

export const SubmitButton = styled.button`
  width: 100%;
  height: 52px;
  border: none;
  border-radius: 999px;
  background: #7c3aed;
  color: #ffffff;
  font-size: 14px;
  font-weight: 900;
  cursor: pointer;
  margin-top: 6px;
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

export const BottomText = styled.p`
  margin-top: 24px;
  text-align: center;
  color: #94a3b8;
  font-size: 14px;
  line-height: 1.5;
`;

export const LoginLink = styled(Link)`
  color: #22c55e;
  font-weight: 900;
  text-decoration: none;
  transition: color 0.25s ease;

  &:hover {
    color: #86efac;
  }

  &:focus {
    outline: 3px solid rgba(34, 197, 94, 0.28);
    outline-offset: 3px;
    border-radius: 8px;
  }
`;