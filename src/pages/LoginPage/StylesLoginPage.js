import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Container = styled.div`
  display: flex;
  height: 100vh; /* altura total da tela */
  width: 100%;
  font-family: Arial, sans-serif;
`;

export const LeftPanel = styled.div`
  color: #FFFFFF;
  flex: 1;
  background: linear-gradient(45deg, #0D0B14 0%, #382054 100% ) ; /* cor visível para teste */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px;

  h1 {
    font-size: 20px;
    text-align: center;
    margin-bottom: 30px;
  }

  span {
    width: 100%;
    max-width: 300px;
    text-align: end;
    margin-top: 20px;
    font-size: 14px;
    
    a {
      color: #FFFFFF;
    }
  }
`;

export const ToRegister = styled(Link)`
  color: #ffffff;
  text-decoration: none;
  font-size: 14px;

  &:hover {
    text-decoration: underline;
  }
`;

export const RightPanel = styled.div`
  flex: 1;
  background: url('./src/assets/image-login-page.jpg') no-repeat center center;
  background-size: cover;
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 300px;

  input {
    padding: 12px;
    border-radius: 6px;
    border: 1px solid #ccc;
    font-size: 16px;
    outline: none;
  }
`;

export const Button = styled.button`
  padding: 12px;
  border-radius: 6px;
  border: none;
  background-color: #bf62f5;
  color: white;
  font-size: 16px;
  cursor: pointer;
`;