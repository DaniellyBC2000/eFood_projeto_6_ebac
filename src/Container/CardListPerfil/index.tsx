
import { useParams } from 'react-router-dom'
import type { MenuDataProps } from '../CardListHome'
import { getDescricaoProduto } from '../../utils'
import Card from '../../components/Card'
import { restaurantes } from '../../data/restaurants'

import {
  BannerContainer,
  CardListContainer,
  ContainerListPerfil,
  SubTitle,
  TextMessage,
  Title
} from './styles'

import { Container } from '../../Global/globalStyle'

const CardListPerfil = () => {
  const { id } = useParams()

  const data = restaurantes.find(
    (item) => item.id === Number(id)
  )

  if (!data) return <h3>Restaurante não encontrado</h3>

  function renderProductList(products: MenuDataProps[]) {
    if (!products.length) {
      return (
        <TextMessage>
          Ainda não existem produtos para este restaurante
        </TextMessage>
      )
    }

    return products.map((product) => (
      <Card
        key={product.id}
        card="secundaria"
        kindButton="button"
        nameButton="Adicionar ao carrinho"
        title={product.nome}
        description={getDescricaoProduto(product.descricao)}
        cover={product.foto}
      />
    ))
  }

  return (
    <ContainerListPerfil>
      <BannerContainer
        style={{ backgroundImage: `url(${data.capa})` }}
      >
        <Container>
          <SubTitle>{data.tipo}</SubTitle>
          <Title>{data.titulo}</Title>
        </Container>
      </BannerContainer>

      <Container>
        <CardListContainer>
          {renderProductList(data.cardapio)}
        </CardListContainer>
      </Container>
    </ContainerListPerfil>
  )
}

export default CardListPerfil
