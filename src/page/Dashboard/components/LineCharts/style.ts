import styled from "styled-components";

export const CharBox = styled.div`
  height: 400px;
  background-color: ${({ theme }) => theme.colors.conteinerColor};
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const Chart = styled.div`
  height: 100%;
  position: relative;
  flex: 1;

`