// Expor funções globalmente se estiver no navegador
window.getBooks = getBooks;
window.renderBooks = renderBooks;
window.addBookToJson = addBookToJson;



// Função para criar ou atualizar um registro
async function saveText(key, value) {
    const endpoint = 'https://api.textdb.online/update/';
    const body = new URLSearchParams({ key, value });
    const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: body.toString()
    });
    const json = await resp.json();
    console.log('Resposta do save:', json);
    //cria um alerta para confirmar que o livro foi adicionado
    alert('Livro adicionado com sucesso!');
    return json;


}





// Função para ler um registro salvo
async function readText(key) {

    const url = `https://textdb.online/${encodeURIComponent(key)}`;
    const resp = await fetch(url);
    if (resp.ok) {
        const text = await resp.text();
        console.log('Texto lido:', text);
        return text;
    } else {
        console.warn('Erro ao ler — status', resp.status);
        return null;
    }
}



async function countCategory(key) {
    const data = await readText(key);
    const books = JSON.parse(data);
    const categorias = books.map(item => {
        const partes = item.info.split("/");
        return decodeURIComponent(partes[3]); // penúltimo segmento
    })
    const categoryCount = categorias.reduce((acc, category) => {
        acc[category] = (acc[category] || 0) + 1;
        return acc;
    }, {});
    console.log(categoryCount)
    return categoryCount;
}

async function addBookToJson(key, bookName, imageLink, downloadUrl, categoria) {
    let currentData = await readText(key);
    let books = [];
    if (currentData) {
        try {
            books = JSON.parse(currentData);
            if (!Array.isArray(books)) {
                console.warn('Dados existentes não são um array. Inicializando com array vazio.');
                books = [];
            }
        } catch (e) {
            console.error('Erro ao fazer parse dos dados existentes:', e);
            books = [];
        }
    }
    const r = /m\/(?<id>[^/.]+)\.png$/;
    const { groups } = imageLink.match(r);
    const idImagem = groups.id;
    // O regex 'r' é usado para extrair o ID da imagem de uma URL.
    // Ele procura por 'm/' seguido por um grupo de caracteres (que não são '/' ou '.')
    // e termina com '.png'. O grupo capturado é nomeado 'id'.

    const r2 = /pdf_dummy\/([^?,]+)/;
    const idGrande = downloadUrl.match(r2)[1];
    // O regex 'r2' é usado para extrair o ID do arquivo de download de uma URL.
    // Ele procura por 'pdf_dummy/' seguido por um grupo de caracteres (que não são '/' ou '?')
    // e termina com o caractere '?'. O grupo capturado é o ID do arquivo.

    const base64Limpo = idGrande.replace(/[^A-Za-z0-9+/=]/g, "");
    //aqui ele irá receber um dicionario json
    const texto2 = atob(base64Limpo);
    const texto2Json = JSON.parse(texto2);
    const idFile = texto2Json.id;
    const name = encodeURIComponent(texto2Json.name);
    const extension = texto2Json.extension;
    const checksumId = texto2Json.checksum_id;

    // info será uma linha unica contendo todas as informações sobre o livro
    // exemplo: o texto2 retorna:
    /*
    {
        "id":"245351",
        "name":"Sherlock Holmes - Obra completa - Arthur Conan Doyle",
        "extension":"pdf",
        "checksum_id":"4763305"}
    
    */
    // logo info deve ser uma linha unica com as informações sepadas por um separador qualquer
    // por exemplo: "245351/" + "Sherlock Holmes - Obra completa - Arthur Conan Doyle" + "/pdf" + "/4763305"
    const info = `${idImagem}/${idFile}/${name}/${categoria}/${extension}/${checksumId}`;

    const newBook = {
        id: books.length + 1,
        info: info
    };

    books.push(newBook);
    const updatedData = JSON.stringify(books);
    return await saveText(key, updatedData);
}

// Função para buscar livros (lê do "banco")
async function getBooks(key) {
    const data = await readText(key);
    try {
        const rawBooks = data ? JSON.parse(data) : [];
        return rawBooks.map(book => {
            if (book.info) {
                const parts = book.info.split('/');
                if (parts.length >= 6) {
                    const idImagem = parts[0];
                    const idFile = parts[1];
                    const name = parts[2];
                    const categoria = parts[3];
                    const extension = parts[4];
                    const checksumId = parts[5];

                    // Reconstruct URLs
                    const image = `https://img2.doceru.com/image/m/${idImagem}.png`;

                    // Reconstruct download URL
                    const downloadJson = JSON.stringify({
                        id: idFile,
                        name: name,
                        extension: extension,
                        checksum_id: checksumId
                    });
                    const base64 = btoa(downloadJson);
                    const download = `https://stream2.doceru.com/pdf_dummy/${base64.replace(/=$/, '')}`;

                    console.log("idFile: ", idFile);
                    console.log("name: ", name);
                    console.log("extension: ", extension);
                    console.log("checksumId: ", checksumId);
                    console.log("base64: ", base64);

                    return {
                        id: book.id,
                        name: name,
                        image: image,
                        download: download,
                        category: categoria,
                        info: book.info
                    };
                }
            }
            // Fallback for old format or invalid info
            return book;
        });
    } catch (e) {
        console.error("Erro ao parsear livros:", e);
        return [];
    }
}

// Função para renderizar livros no DOM
function renderBooks(books, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = ''; // Limpa container

    if (books.length === 0) {
        container.innerHTML = '<p>Nenhum livro encontrado.</p>';
        return;
    }

    books.forEach(book => {
        const bookDiv = document.createElement('div');
        bookDiv.style.margin = '10px';
        bookDiv.style.padding = '10px';
        bookDiv.style.border = '1px solid gray';
        bookDiv.style.width = '150px';

        const img = document.createElement('img');
        img.src = book.image;
        img.style.width = '100px';
        img.style.height = '120px';
        img.style.display = 'block';
        img.style.margin = '0 auto';

        const title = document.createElement('div');
        title.textContent = decodeURIComponent(book.name);
        title.style.margin = '10px 0';
        title.style.fontWeight = 'bold';

        const btnDownload = document.createElement('button');
        btnDownload.textContent = 'Download';
        btnDownload.onclick = () => window.open(book.download, '_blank');

        const btnDetails = document.createElement('button');
        btnDetails.textContent = 'Detalhes';



        bookDiv.appendChild(img);
        bookDiv.appendChild(title);
        bookDiv.appendChild(btnDownload);
        bookDiv.appendChild(btnDetails);

        container.appendChild(bookDiv);
    });
}

function renderPagination(totalBooks, currentPage, category, query) {

    const paginationContainer = document.getElementById('pagination');
    if (!paginationContainer) return;
    paginationContainer.innerHTML = '';

    const totalPages = Math.ceil(totalBooks / 10);
    for (let i = 1; i <= totalPages; i++) {
        const link = document.createElement('a');
        link.textContent = i;

        const params = new URLSearchParams();
        if (category && category !== 'null') params.set('category', category);
        if (query && query !== 'null') params.set('q', query);
        params.set('page', i);

        link.href = `livraria-do-burro.html?${params.toString()}`;

        if (i === currentPage) {
            link.style.backgroundColor = 'gray';
            link.style.color = 'white';
        }

        link.style.margin = '0 5px'; // Add some spacing

        paginationContainer.appendChild(link);
    }
}

function renderEditBooks(books, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = ''; // Limpa container

    books.forEach(book => {
        const bookDiv = document.createElement('div');
        bookDiv.style.margin = '10px';
        bookDiv.style.padding = '10px';
        bookDiv.style.border = '1px solid gray';
        bookDiv.style.width = '150px';

        const img = document.createElement('img');
        img.src = book.image;
        img.style.width = '100px';
        img.style.height = '120px';
        img.style.display = 'block';
        img.style.margin = '0 auto';

        const title = document.createElement('div');
        title.textContent = book.name;
        title.style.margin = '10px 0';
        title.style.fontWeight = 'bold';

        const btnDownload = document.createElement('button');
        btnDownload.textContent = 'Download';
        btnDownload.onclick = () => window.open(book.download, '_blank');

        const btnDetails = document.createElement('button');
        btnDetails.textContent = 'Detalhes';

        const btnEdit = document.createElement('button');
        btnEdit.textContent = 'Editar';

        bookDiv.appendChild(img);
        bookDiv.appendChild(title);
        bookDiv.appendChild(btnDownload);
        bookDiv.appendChild(btnDetails);
        bookDiv.appendChild(btnEdit);

        container.appendChild(bookDiv);
    });
}

async function renderBooksByCategory(category, containerId) {
    const allBooks = await getBooks(DB_KEY);
    const filteredBooks = allBooks.filter(book => book.category === category);
    renderBooks(filteredBooks, containerId);
}






async function deleteBookById(key, bookId) {
    let currentData = await readText(key);
    let books = [];
    if (currentData) {
        try {
            books = JSON.parse(currentData);
            if (!Array.isArray(books)) {
                console.warn('Dados existentes não são um array. Nenhuma exclusão realizada.');
                return null;
            }
        } catch (e) {
            console.error('Erro ao fazer parse dos dados existentes para exclusão:', e);
            return null;
        }
    }

    const initialLength = books.length;
    const updatedBooks = books.filter(book => book.id !== bookId);

    if (updatedBooks.length < initialLength) {
        const updatedData = JSON.stringify(updatedBooks);
        console.log(`Livro com ID ${bookId} deletado.`);
        return await saveText(key, updatedData);
    } else {
        console.warn(`Livro com ID ${bookId} não encontrado.`);
        return null;
    }
}

async function searchBooksByName(key, searchTerm) {
    let currentData = await readText(key);
    let books = [];
    if (currentData) {
        try {
            books = JSON.parse(currentData);
            if (!Array.isArray(books)) {
                console.warn('Dados existentes não são um array. Nenhuma busca realizada.');
                return [];
            }
        } catch (e) {
            console.error('Erro ao fazer parse dos dados existentes para busca:', e);
            return [];
        }
    }

    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    const foundBooks = books.filter(book =>
        // Verifica se o nome do livro existe e, em caso afirmativo,
        // converte-o para minúsculas e verifica se inclui o termo de busca.
        // Isso garante que a busca seja case-insensitive e evita erros se 'book.name' for nulo ou indefinido.
        book.name && book.name.toLowerCase().includes(lowerCaseSearchTerm)
    );



    console.log(`Livros encontrados para "${searchTerm}":`, foundBooks);
    return foundBooks;
}
