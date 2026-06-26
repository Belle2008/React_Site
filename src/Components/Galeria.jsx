import CardFoto from './CardFoto.jsx'

function Galeria() {
    // Cada objeto do array representa um card que aparecerá na tela.
    const fotos = [
        {
          imagem: './imagens/fotos1.jpg',
              titulo: 'Nome do produto',
          descricao: 'descrição pequena sobre o produto .'
        },
        {
          imagem: '/imagens/foto2.jpg',
          titulo: 'Nome do produto',
          descricao: 'descrição pequena sobre o produto .'
        },
        {
          imagem: '/imagens/foto3.jpg',
          titulo: 'Nome do produto',
          descricao: 'descrição pequena sobre o produto .'
        }
      ] 
return (
    <section className="galeria">
        <div className="titulo-secao">
        <h2>Galeria</h2>
        </div>
        <div className="grade-fotos">
            {fotos.map((foto) => ( 
            <CardFoto
            key={foto.imagem}
            imagem={foto.imagem} 
            titulo={foto.titulo}
            descricao={foto.descricao}
        />
        ))}
        </div>
        </section>    
    )
}

export default Galeria