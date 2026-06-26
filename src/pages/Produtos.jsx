import Container from '../Components/Container.jsx'
import SecaoTexto from '../Components/SecaoTexto.jsx'
import Botao from '../Components/Botao.jsx'

function Produtos() {
  return (
    <Container>
      <SecaoTexto
        titulo="Nossos Produtos"
        texto="Conheça nossa linha de cosméticos desenvolvidos para hidratar, revitalizar e cuidar da sua pele utilizando ingredientes naturais."
        imagem="/imagens/foto5.jpg"
      />

      <section className="info-extra">
        <div className="info-card">
          <h3> Sérum Facial Revitalizante</h3>
          <p>Hidratação profunda e luminosidade natural.</p>
        </div>

        <div className="info-card">
          <h3> Óleo Corporal Natural</h3>
          <p>Nutrição intensa para uma pele macia e saudável.</p>
        </div>

        <div className="info-card">
          <h3>Loção Hidratante Premium</h3>
          <p>Proteção e hidratação prolongada para o dia a dia.</p>
        </div>
      </section>

      <Botao texto="Conhecer coleção" />
    </Container>
  )
}

export default Produtos