// Aqui vai o usuarioService

// import { db } from "../firebase/firebase.js";
import { ref, set, onValue, get, remove } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

export function salvarUsuarios(db, id, data) {
    return set(ref(db, "usuarios/" + id), data);
}

//atualizar usuario
export function atualizarUsuarios(db, id, data) {
    return set(ref(db, "usuarios/" + id), data);
}

//deletar usuario
export function deletarUsuarios(db, id) {
    return remove(ref(db, "usuarios/" + id));
}


export function ouvirUsuarios(db, callback) {
    const userRef = ref(db, "usuarios/" + id);
    onValue(userRef, snapshot => {
        callback(snapshot.val());
    });
}



export async function getAllUsersOnce(db) {
    const snapshot = await get(ref(db, "usuarios"));

    if (!snapshot.exists()) return [];

    const data = snapshot.val();

    return Object.entries(data).map(([id, value]) => ({
        id,
        ...value
    }));
}

export async function getUserById(id, db) {
    const snapshot = await get(ref(db, "usuarios/" + id));

    if (!snapshot.exists()) return null;

    const data = snapshot.val();

    return {
        id,
        ...data
    };
}




