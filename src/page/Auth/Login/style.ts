import { Form } from "antd";
import styled from "styled-components";

export const AuthLayoutWrap = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.colorPrimary} 0%, 
    ${({ theme }) => theme.colors.colorPrimary} 25%,
    ${({ theme }) => theme.colors.loginBg1} 25%,
    ${({ theme }) => theme.colors.loginBg1} 50%,
    ${({ theme }) => theme.colors.loginBg2} 50%,
    ${({ theme }) => theme.colors.loginBg2} 75%,
    ${({ theme }) => theme.colors.colorPrimary} 75%,
    ${({ theme }) => theme.colors.colorPrimary} 100%
  );
  background-size: 200% 200%;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, 
      transparent 30%, 
      ${({ theme }) => theme.colors.loginBgTransparent} 50%, 
      transparent 70%
    );
    background-size: 300% 300%;
    animation: shimmer 8s infinite linear;
  }

  @keyframes shimmer {
    0% {
      background-position: 0% 0%;
    }
    100% {
      background-position: 300% 300%;
    }
  }
`;

export const LoginForm = styled(Form)`
  width: 400px;
  padding: 0 20px;
  background-color: ${({theme}) => theme.colors.loginForm};
  border-radius: 20px;
  flex-direction: row;
  justify-content: center;
`

export const LoginFormTitleWrap = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
  align-items: center;
`

export const LoginFormTitle = styled.h1`
  text-align: center;
  color: ${({ theme }) => theme.colors.colorPrimary};
`