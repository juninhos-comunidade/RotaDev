import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  height: 100vh; /* altura total da tela */
  width: 100%;
  padding-inline: 230px;
  font-family: Arial, sans-serif;
  margin-inline: auto;
  background: linear-gradient(45deg, #0D0B14 0%, #382054 100% ) ;
`;

export const H1 = styled.h1`
  margin-bottom: 16px;
  color: #FFF;
`;

export const Paragraph = styled.p`
  margin-bottom: 20px;
  color: #FFF;
`;

export const DivButton = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
`;