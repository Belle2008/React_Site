import Container from '../Components/Container.jsx'
import SecaoTexto from '../Components/SecaoTexto.jsx'
import Botao from '../Components/Botao.jsx'

function Contato() {
  return (
    <Container>
      <SecaoTexto
        titulo="Entre em Contato"
        texto="Nossa equipe está pronta para tirar dúvidas, receber sugestões e ajudar você a encontrar os produtos ideais para sua rotina de cuidados."
      />

      <section className="info-extra">
        <div className="info-card">
          <h3> Endereço</h3>
          <p>aaaaaaaaa aaaaaaaaa</p>
        </div>

        <div className="info-card">
          <h3> Telefone</h3>
          <p>(11) 99999-9999</p>
        </div>

        <div className="info-card">
          <h3>E-mail</h3>
          <p>contato@nomemarca.com.br</p>
        </div>
      </section>

      <Botao texto="Enviar mensagem" />
    </Container>
  )
}

export default Contato