function SecaoTexto({ titulo, texto, imagem }) {
    return (
      <section className="secao-texto">
        <div className="secao-conteudo">
          <h2>{titulo}</h2>
          <p>{texto}</p>
        </div>
  
        <div className="secao-imagem">
          <img src={imagem} alt={titulo} />
        </div>
      </section>
    )
  }
  
  export default SecaoTexto