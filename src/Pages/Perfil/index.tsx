import Cabecalho from "../../components/Cabecalho";
import Rodape from "../../components/Rodape";
import CardListPerfil from "../../Container/CardListPerfil";

import { ContentContainer, PerfilContainer } from "./styles";

const Perfil = () => {
  return (
    <PerfilContainer>
      <Cabecalho title="Restaurantes" />
      <ContentContainer>
        <CardListPerfil />
      </ContentContainer>
      <Rodape />
    </PerfilContainer>
  );
};

export default Perfil;
