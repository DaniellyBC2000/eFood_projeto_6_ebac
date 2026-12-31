import styled from "styled-components";
import theme from "../../Global/theme";
import backgroundImage from "../../assets/images/fundo/fundo.png";
import { Container } from "../../Global/globalStyle";
import { Link } from "react-router-dom";

export const CabecalhoContainer = styled.header`
  width: 100%;
  padding: 64px 0 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: url(${backgroundImage});
  background-size: cover;
  background-repeat: no-repeat;

  ${Container} {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
`;

export const CabecalhoHeader = styled.div`
  color: ${theme.cores.texto};
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const Title = styled.h1`
  font-size: ${theme.fontTamanhos.headP};
  font-weight: 900;
`;

export const TitleLink = styled(Link)`
  color: ${theme.cores.texto};
  font-size: ${theme.fontTamanhos.headP};
  text-decoration: none;
  font-weight: 900;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Text = styled.h2`
  max-width: 539px;
  color: ${theme.cores.texto};
  text-align: center;
  font-size: ${theme.fontTamanhos.headG};
  font-weight: 900;
  line-height: normal;
  margin-top: 138px;
`;
