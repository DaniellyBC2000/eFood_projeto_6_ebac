import Logo from '../Logo'
import { SocialLinks } from '../../utils/lista'

import { RodapeContainer, SocialIcons, Text } from './styles'
import LogoImage from '../../assets/images/icones/logo.png'

const Rodape = () => (
  <RodapeContainer>
    <Logo kind="link" cover={LogoImage} title="Logo eFood" to="/" />
    <SocialIcons>
      {SocialLinks.map((item) => (
        <img src={item.icon} alt={item.title} key={item.id} />
      ))}
    </SocialIcons>
    <Text>
      A efood é uma plataforma para divulgação de estabelecimentos, a
      responsabilidade pela entrega, qualidade dos produtos é toda do
      estabelecimento contratado.
    </Text>
  </RodapeContainer>
)

export default Rodape;