//service para categorias
import { db } from "../firebase/firebase.js";
import { ref, set, onValue, get, remove } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";


export function saveCategory(id, data) {
    return set(ref(db, "categories/" + id), data);
}

export function updateCategory(id, data) {
    return set(ref(db, "categories/" + id), data);
}

export function deleteCategory(id) {
    return remove(ref(db, "categories/" + id));
}

export function listenToCategory(id, callback) {
    const categoryRef = ref(db, "categories/" + id);
    onValue(categoryRef, snapshot => {
        callback(snapshot.val());
    });
}

export async function getAllCategoriesOnce() {
    const snapshot = await get(ref(db, "categories"));

    if (!snapshot.exists()) return [];

    const data = snapshot.val();

    return Object.entries(data).map(([id, value]) => ({
        id,
        ...value
    }));
}
