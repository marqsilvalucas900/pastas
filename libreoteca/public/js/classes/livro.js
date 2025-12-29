//criar uma classe para livro
export class Livro {
    constructor(id, titulo, autorId, preco, nota, paginas, urlDownload, urlImagem) {
        this.id = id;
        this.titulo = titulo;
        this.autorId = autorId;
        this.preco = preco;
        this.nota = nota;
        this.paginas = paginas;
        this.urlDownload = urlDownload;
        this.urlImagem = urlImagem;
    }
}   