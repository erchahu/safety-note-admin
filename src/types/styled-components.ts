import 'styled-components';

declare module 'styled-components' {
  
  export interface DefaultTheme {
    colors: {
      /**
       * custom
       */
      white: string;
      bodyColor: string;
      conteinerColor: string;
      colorPrimary: string;

      /***
       * login form start
       * */ 
      loginForm: string;
      loginBg1: string;
      loginBg2: string;
      loginBgTransparent: string;

      /**
       * home/dashboard
       */
      dashBoardColor1: string;
      dashBoardColor2: string;
      dashBoardColor3: string;
      dashBoardColor4: string;
    },
    borderRadius: {
      cardRadius: number;
    }
  }

}