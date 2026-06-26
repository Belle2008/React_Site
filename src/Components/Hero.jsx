import Botao from './Botao.jsx'

function Hero() {
    //Hero é a primeira área visual da Home e apresenta a ideia do projeto. 
    return (
        <section className="hero">
            <div className="hero-conteudo">
              
                <h1>Sua beleza é única. Nosso cuidado também.</h1>
                <p>
                Na [Nome da Marca], acreditamos que cada pessoa carrega uma beleza única, e nosso propósito é realçá-la de forma natural e harmoniosa.
                Com tratamentos modernos, tecnologia de ponta e uma equipe especializada, oferecemos experiências personalizadas para cuidar da sua pele,
                corpo e bem-estar.
                </p>
              
                </div>

                <div className="painel-projeto" aria-label="Resumo do projeto">
                    <strong>Cadastra-se</strong>
                    <span>Primeiro Nome</span>
                    <span>Sobrenome</span>
                    <span>Email</span>
                    <span>Celular</span>
                    </div>
                
      </section>                 
    )
}

export default Hero