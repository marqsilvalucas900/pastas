//service para livros
import { db } from "../firebase/firebase.js";
import { ref, set, onValue, get, remove, push } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";


export function salvarLivros(id, data) {
    return set(ref(db, "livros/" + id), data);
}

export function atualizarLivros(id, data) {
    return set(ref(db, "livros/" + id), data);

}

export function deletarLivros(id) {
    return remove(ref(db, "livros/" + id));
}

export function ouvirLivros(id, callback) {
    const userRef = ref(db, "livros/" + id);
    onValue(userRef, snapshot => {
        callback(snapshot.val());
    });
}



export async function getAllBooksOnce() {
    const snapshot = await get(ref(db, "books"));

    if (!snapshot.exists()) return [];

    const data = snapshot.val();

    return Object.entries(data).map(([id, value]) => ({
        id,
        ...value
    }));
}

export async function getBooksByUserId(userId) {
    const snapshot = await get(ref(db, "livros"));

    if (!snapshot.exists()) return [];

    const data = snapshot.val();

    const livros = Object.entries(data).map(([id, value]) => ({
        id,
        ...value
    }));

    return livros.filter(book => book.userId === userId);

}

export async function searchBooks(query) {
    const books = await getAllBooksOnce();
    
    if (!query || query.trim() === '') {
        return books;
    }
    
    const searchTerm = query.toLowerCase().trim();
    
    return books.filter(book => {
        const title = (book.title || '').toLowerCase();
        const author = (book.autor || '').toLowerCase();
        
        return title.includes(searchTerm) || author.includes(searchTerm);
    });
}
export async function addBook(bookData) {
    const books = await getAllBooksOnce();
    let maxId = 0;
    
    // Find the highest numeric ID
    if (books && books.length > 0) {
        books.forEach(book => {
            // Ensure we are parsing the ID correctly (it might be a string in the DB)
            const id = parseInt(book.id, 10);
            if (!isNaN(id) && id > maxId) {
                maxId = id;
            }
        });
    }
    
    // Increment to get new ID
    const newId = maxId + 1;
    
    // Save to "books/[newId]"
    return set(ref(db, "books/" + newId), {
        ...bookData,
        id: newId
    });
}
