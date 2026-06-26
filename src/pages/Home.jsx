import Container from '../Components/Container.jsx'
import Hero from '../Components/Hero.jsx'
import SecaoTexto from '../Components/SecaoTexto.jsx'
import Galeria from '../Components/Galeria.jsx'

function Home() {
  return (
    <Container>
      <Hero />
      <SecaoTexto
        titulo="Beleza natural e sustentável"
        texto="Nossos produtos são desenvolvidos com ingredientes naturais e selecionados para proporcionar cuidado, hidratação e bem-estar."
        imagem="/imagens/foto4.jpg"
      />
      <Galeria />
    </Container>
  )
}

export default Home