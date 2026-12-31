import styled from "styled-components";
import theme from "../../Global/theme";

export const TagContainer = styled.div`
  display: inline-block;
  margin-left: 8px;
  padding: 6px 10px;
  background-color: ${theme.cores.texto};
`;

export const TagTitle = styled.h3`
  color: ${theme.cores.fundo};
  text-align: center;
  font-size: 12px;
  font-weight: 700;
`;
