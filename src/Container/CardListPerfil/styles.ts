import styled from "styled-components";
import theme from "../../Global/theme";
import { Container } from "../../Global/globalStyle";

export const ContainerListPerfil = styled.main`
  position: relative;
`;

export const BannerContainer = styled.div`
  width: 100%;
  height: 280px;
  padding: 25px 0 32px;
  display: block;
  background: no-repeat center/cover;
  position: relative;

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: ${theme.cores.sobreposicao2};
    content: "";
  }

  ${Container} {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    z-index: 1;
  }
`;

export const CardListContainer = styled.div`
  padding: 80px 0 120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  column-gap: 32px;
  row-gap: 32px;

  background-color: ${theme.cores.fundo};
`;

export const Title = styled.h1`
  color: ${theme.cores.branco};
  font-size: ${theme.fontTamanhos.headM};
  font-weight: 900;
`;

export const SubTitle = styled.p`
  color: ${theme.cores.branco};
  font-size: ${theme.fontTamanhos.headM};
  font-weight: 100;
  opacity: 0.8;
`;

export const TextMessage = styled.p`
  color: ${theme.cores.texto};
  font-size: ${theme.fontTamanhos.headP};
  font-weight: 400;
`;
