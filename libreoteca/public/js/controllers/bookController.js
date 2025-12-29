import { getAllBooksOnce, searchBooks as searchBooksService } from "../services/bookService.js";
import { renderBooks, showLoader } from "../views/booksView.js";
import { renderPagination } from "../views/booksView.js";



export async function listBooks(db,category, page) {
    // Mostra o loader antes de carregar
    showLoader();
    
    const books = await getAllBooksOnce();

    // Filter by category FIRST
    let filteredBooks = books;
    if(category !== 'all'){
        filteredBooks = books.filter(book => book.category == category);
    }

    // Calculate pagination based on FILTERED books
    const totalBooks = filteredBooks.length;
    const totalPages = Math.ceil(totalBooks / 10);
    
    // THEN paginate the filtered results
    const booksPerPage = filteredBooks.slice((page - 1) * 10, page * 10);

    renderBooks(booksPerPage);

    renderPagination(page, totalPages, (targetPage) => listBooks(db, category, targetPage));
    return true;
}


export async function countBooks() {
    const books = await getAllBooksOnce();
    const totalBooks = books.length;
    return totalBooks;
}

export async function getBooksByCategories(categoria) {
    const books = await getAllBooksOnce();
    return books.filter(book => book.category === categoria);
}


export function renderCategory(category){

}

export async function searchBooks(db, query, page = 1) {
    // Mostra o loader antes de buscar
    showLoader();
    
    const books = await searchBooksService(query);
    
    // Calculate pagination
    const totalBooks = books.length;
    const totalPages = Math.ceil(totalBooks / 10);
    
    // Paginate the results
    const booksPerPage = books.slice((page - 1) * 10, page * 10);
    
    renderBooks(booksPerPage);
    renderPagination(page, totalPages, (targetPage) => searchBooks(db, query, targetPage));
    
    return books.length;
}