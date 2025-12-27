import { Card, Statistic } from "antd";
import styled, { type DefaultTheme } from "styled-components";

export const CardWrap = styled(Card)<{
  countUpBg: keyof DefaultTheme['colors'];
}>`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.conteinerColor};

  &:hover {
    .svg-icon--wrap {
      background-color: ${({ countUpBg, theme }) => theme.colors[countUpBg]};
    }
  }
`

export const CardContent = styled.div`
  display: flex;
  justify-content: space-between;
`

export const SvgIconWrap = styled.div`
  padding: 10px;
  border-radius: ${({ theme }) => theme.borderRadius.cardRadius}px;
`

export const ValueWrap = styled(Statistic)`
  flex: 1;
  text-align: right;
`