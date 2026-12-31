import Rodape from '../../components/Rodape'
import Cabecalho from '../../components/Cabecalho'
import CardListHome from '../../Container/CardListHome'
import { Container } from '../../Global/globalStyle'
import { HomeContainer } from './styles'

const Home = () => (
  <HomeContainer>
    <Cabecalho textContent="Viva experiências gastronômicas no conforto da sua casa" />
    <Container>
      <CardListHome />
    </Container>
    <Rodape />
  </HomeContainer>
)

export default Home