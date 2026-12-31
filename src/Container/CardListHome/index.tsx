import Card from "../../components/Card";
import { CardListContainer } from "./styles";
import Star from "../../assets/images/icones/star.svg";
import { getDescricao } from "../../utils";
import { restaurantes } from '../../data/restaurants'

console.log('Restaurantes:', restaurantes)

export type MenuDataProps = {
  id: number;
  nome: string;
  descricao: string;
  foto: string;
  porcao: string;
  preco: number;
};

export type RestaurantsDataProps = {
  id: number;
  titulo: string;
  avaliacao: string;
  destacado: boolean;
  tipo: string;
  descricao: string;
  capa: string;
  cardapio: MenuDataProps[];
};

const CardListHome = () => {
  return(
  <CardListContainer>
    {restaurantes.map((item) => (
      <Card
        key={item.id}
        card="primaria"
        kindButton="link"
        nameButton="Saiba Mais"
        to={`/perfil/${item.id}`}
        iconName={Star}
        title={item.titulo}
        description={getDescricao(item.descricao)}
        rating={item.avaliacao}
        tagType={item.tipo}
        tagHighlight={item.destacado}
        cover={item.capa}
      />
    ))}
  </CardListContainer>
);
};

export default CardListHome;
