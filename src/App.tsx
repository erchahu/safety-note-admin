import { ConfigProvider } from "antd";
import Routers from "./routes";
import { ThemeProvider } from "styled-components";
import { customTheme } from "./theme";

function App() {
  return (
    <ThemeProvider theme={customTheme}>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: customTheme.colors.colorPrimary,
            colorBgContainer: customTheme.colors.conteinerColor
          },
        }}
      >
        <Routers />
      </ConfigProvider>
    </ThemeProvider>
  );
}

export default App;
