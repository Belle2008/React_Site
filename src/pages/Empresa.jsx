import Container from '../Components/Container.jsx'
import SecaoTexto from '../Components/SecaoTexto.jsx'

function Empresa() {
  return (
    <Container>
      <SecaoTexto
        titulo="Nossa História"
        texto="A Naturora nasceu com o propósito de unir beleza, bem-estar e sustentabilidade. Desenvolvemos produtos inspirados na natureza, utilizando ingredientes cuidadosamente selecionados para proporcionar uma experiência de autocuidado consciente."
        imagem="/imagens/foto6.jpg"
      />

      <section className="info-extra">
        <div className="info-card">
          <h3> Ingredientes Naturais</h3>
          <p>Selecionamos matérias-primas de origem responsável e alta qualidade.</p>
        </div>

        <div className="info-card">
          <h3> Sustentabilidade</h3>
          <p>Valorizamos embalagens e processos que respeitam o meio ambiente.</p>
        </div>

        <div className="info-card">
          <h3> Bem-estar</h3>
          <p>Promovemos cuidados que unem beleza, conforto e saúde da pele.</p>
        </div>
      </section>
    </Container>
  )
}

export default Empresa