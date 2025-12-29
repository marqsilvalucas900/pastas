/**
 * Mostra o loader de carregamento e limpa os livros antigos
 */
export function showLoader() {
    const grid = document.getElementById('booksGrid');
    if (grid) {
        // Limpa todo o conteúdo da grid
        grid.innerHTML = '';
        
        // Adiciona apenas o loader
        const loader = document.createElement('div');
        loader.className = 'loader';
        loader.id = 'booksLoader';
        grid.appendChild(loader);
    }
}

/**
 * Esconde o loader de carregamento
 */
export function hideLoader() {
    const loader = document.getElementById('booksLoader');
    if (loader) {
        loader.classList.add('hidden');
    }
}

export function renderBooks(books) {
    
    
    const element = document.getElementById('booksGrid');
    element.innerHTML = '';
    
    // Adiciona o loader de volta ao DOM
    const loader = document.createElement('div');
    loader.className = 'loader hidden';
    loader.id = 'booksLoader';
    element.appendChild(loader);
    
    books.forEach((book)=>{
        inserirHTMLComVariaveis('booksGrid',book);
    });
    
    // Esconde o loader após renderizar os livros
    hideLoader();

    return;
}


function sanitizarHTML(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}

function inserirHTMLComVariaveis(elementoId, dados) {
    
    const elemento = document.getElementById(elementoId);

    const atualContent = elemento.innerHTML || '';
    
    const template = `
        <div class="book-card" data-category="{{category}}">
                            <div class="book-cover">
                                <img src="{{imgLink}}" alt="{{title}}">
                            </div>
                            <div class="book-info">
                                <h3 class="book-title">{{title}}</h3>
                                <p class="book-author">{{autor}}</p>
                                <div class="book-meta">
                                    <span> Páginas: {{pages}}</span>
                                    <span> Downloads: {{downloadQtd}}</span>
                                </div>
                                <a href="{{downloadLink}}" class="download-btn" data-book-id="{{id}}">
                                    <i class="fas fa-download"></i> Baixar Gratuitamente
                                </a>
                            </div>
                        </div>
            `;

    
    // Substituir variáveis no template
    let html = template;
    for (const [chave, valor] of Object.entries(dados)) {
        html = html.replaceAll(`{{${chave}}}`, sanitizarHTML(valor));
    }

    elemento.innerHTML = atualContent + html;
}

// const dataBook = {
//     bookId:  
//     tittle: "Meu Artigo <script>alert('xss')</script>",
//     autor: "Este é o conteúdo do artigo...",
//     category: "João Silva",
//     imgLink:,
//     pages:,
//     downloadLink:,
//     downloadQtd:
// };


export function renderPagination(page, totalPages, onPageClick) {
    const element = document.getElementsByClassName('pagination')[0];
    element.innerHTML = '';

    const pagesPerBatch = 5;
    // Calculate the current batch index
    const currentBatch = Math.ceil(page / pagesPerBatch);
    const startPage = (currentBatch - 1) * pagesPerBatch + 1;
    const endPage = Math.min(startPage + pagesPerBatch - 1, totalPages);

    // Create Left Arrow (Previous Batch)
    if (startPage > 1) {
        const setaE = document.createElement('a');
        setaE.innerHTML = '&laquo;'; // Left double angle quote
        setaE.href = '#';
        setaE.addEventListener('click', (event) => {
            event.preventDefault();
            // Go to the last page of the previous batch
            onPageClick(startPage - 1);
        });
        element.appendChild(setaE);
    }

    // Create Page Numbers
    for (let i = startPage; i <= endPage; i++) {
        const a = document.createElement('a');
        if (i === page) {
            a.classList.add('active');
        }
        a.textContent = i;
        a.href = '#';
        a.addEventListener('click', (event) => {
            event.preventDefault();
            onPageClick(i);
        });
        element.appendChild(a);
    }

    // Create Right Arrow (Next Batch)
    if (endPage < totalPages) {
        const setaD = document.createElement('a');
        setaD.innerHTML = '&raquo;'; // Right double angle quote
        setaD.href = '#';
        setaD.addEventListener('click', (event) => {
            event.preventDefault();
            // Go to the first page of the next batch
            onPageClick(endPage + 1);
        });
        element.appendChild(setaD);
    }
}
