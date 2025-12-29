import { getAuth, signInAnonymously, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
// import { app } from "../firebase/firebase.js";

// const auth = getAuth(app);

// ===============================
// LOGIN ANÔNIMO
// ===============================
export function loginAnonymous(auth) {
    return signInAnonymously(auth);
}

// ===============================
// LOGIN COM EMAIL E SENHA
// ===============================
export function loginEmail(auth, email, password) {
    return signInWithEmailAndPassword(auth, email, password);
}

// ===============================
// REGISTRO DE USUÁRIO
// ===============================
export function registerEmail(auth, email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
}

// ===============================
// LOGOUT
// ===============================
export function logout(auth) {
    return signOut(auth);
}

// ===============================
// OBSERVADOR DE SESSÃO
// ===============================
export function onAuthChange(auth, callback) {
    return onAuthStateChanged(auth, user => {
        if (user) {
            callback({
                uid: user.uid,
                email: user.email,
                isAnonymous: user.isAnonymous
            });
        } else {
            callback(null);
        }
    });
}