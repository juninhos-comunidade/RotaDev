import styled, { css } from "styled-components";

export const ButtonContainer = styled.button`
  width: ${({ $full }) => ($full ? "100%" : "auto")};

  padding: 12px 24px;
  border: none;
  border-radius: 8px;

  background: #6c5ce7;
  color: #ffffff;

  font-size: 16px;
  font-weight: 600;
  font-family: inherit;
  text-decoration: none;

  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    filter: brightness(0.9);
  }

  ${({ $variant }) =>
    $variant === "secondary" &&
    css`
      background: transparent;
      color: #6c5ce7;
      border: 1px solid #6c5ce7;
    `}
`;