import Logo from "../Logo";

import {
  CabecalhoContainer,
  CabecalhoHeader,
  Text,
  TextContainer,
  Title,
  TitleLink,
} from "./styles";
import { Container } from "../../Global/globalStyle";
import LogoImage from "../../assets/images/icones/logo.png";

type HeroProps = {
  title?: string;
  textContent?: string;
};

const Cabecalho = ({ textContent, title }: HeroProps) => {
      function renderHeaderContent() {
        if (title) {
          return (
            <>
              <TitleLink to="/">{title}</TitleLink>
              <Logo kind="link" cover={LogoImage} title="Logo eFood" to="/" />
              <Title>0 produto(s) no carrinho</Title>
            </>
          )
        }

        return <Logo kind="link" cover={LogoImage} title="Logo eFood" to="/" />
      }

  return (
    <CabecalhoContainer>
      <Container>
        <CabecalhoHeader>{renderHeaderContent()}</CabecalhoHeader>
        {textContent && (
          <TextContainer>
            <Text>{textContent}</Text>
          </TextContainer>
        )}
      </Container>
    </CabecalhoContainer>
  );
};

export default Cabecalho;
