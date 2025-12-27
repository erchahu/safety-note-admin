import { Layout } from "antd";
import styled from "styled-components";

const { Sider } = Layout;
export const MenuLayoutContainer = styled.div`
  height: 100%;
`;

export const MenuLayoutBox = styled(Layout)`
  gap: 6px;
  height: 100%;
  background-color: ${({ theme }) => theme.colors.bodyColor};
`;

export const MenuLogo = styled.div`
  display: flex;
  justify-content:flex-start;
  gap: 10px;
  align-items: center;
  padding: 0 20px;

  border-bottom: 2px solid rgb(240, 240, 240);
`;

export const CollapseButton = styled.div``;

export const SiderBar = styled(Sider)`
  box-shadow: 2px 0 8px 0 rgba(29, 35, 41, 0.05);
  display: flex;
  flex-direction: column;
  border-right: 2px solid rgb(240, 240, 240);
  background: ${({ theme }) => theme.colors.bodyColor};

  & .ant-layout-sider-children {
    display: flex;
    flex-direction: column;
  }
`;

export const SiderBarTop = styled.div`
  flex: 1;
  border-bottom: 2px solid rgb(240, 240, 240);
`;

export const SiderBarBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const SiderBarBottomItem = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
  gap: 6px;
  padding: 10px;

  & + & {
    border-left: 2px solid rgb(240, 240, 240);
  }
`

export const LayoutContentBox = styled(Layout.Content)`
  background: ${({ theme }) => theme.colors.bodyColor};
`;