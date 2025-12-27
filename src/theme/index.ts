import type { DefaultTheme } from "styled-components";

const colors: DefaultTheme["colors"] = {
  white: '#FFFFFF',
  bodyColor: '#f0f2f5',
  conteinerColor: '#FFFFFF',
  colorPrimary: "#d6655a",

  loginForm: "#d8c7c5ff",
  loginBg1: "#f5f5f5",
  loginBg2: "#e8e8e8",
  loginBgTransparent: "rgba(255, 255, 255, 0.2)",

  dashBoardColor1: '#6bc6c5',
  dashBoardColor2: '#57a1f1',
  dashBoardColor3: '#e25d6f',
  dashBoardColor4: '#63a3da'
};

const borderRadius: DefaultTheme["borderRadius"] = {
  cardRadius: 8,
};

export const customTheme: DefaultTheme = {
  colors,
  borderRadius
};
