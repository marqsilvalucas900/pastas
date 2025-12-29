import { loginEmail, registerEmail } from "../services/authService.js";
import { renderErrorMessageEmail, renderErrorMessagePassword } from "../views/mensagemView.js";
import { validateEmail, validatePassword } from "../utils/validators.js";
import { salvarUsuarios } from "../services/usuarioService.js";


export function login(auth) {
    console.log("Entrou em login");
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    try {
        email = validateEmail(email);
    } catch (e) {
        //redireciona para a pagina de login
        renderErrorMessageEmail(e.message);

    }

    try {
        password = validatePassword(password);
    } catch (e) {
        //redireciona para a pagina de login
        renderErrorMessagePassword(e.message);
    }

    if (!email || !password) {
        return false;
    }

    console.log("Logar");
    loginEmail(auth, email, password)
        .then(() => {
            setTimeout(() => {
                window.location.href = "/index";
            }, 1000);
        })
        .catch(error => renderErrorMessageEmail(error.message));
    return true;
}



export function register(auth) {
    console.log("Entrou em register");
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    try {
        email = validateEmail(email);
    } catch (e) {
        //redireciona para a pagina de register
        renderErrorMessageEmail(e.message);

    }

    try {
        password = validatePassword(password);
    } catch (e) {
        //redireciona para a pagina de register
        renderErrorMessagePassword(e.message);
    }

    if (!email || !password) {
        return false;
    }


    console.log("Registrar");
    registerEmail(auth, email, password)
        .then((userCredential) => {
            console.log("aqui");
            const user = userCredential.user;
            setTimeout(() => {
                window.location.href = "index.html";
                console.log("user: " + user);
                console.log("uid: " + user.uid);
            }, 1000);

        })
        .catch(error => renderErrorMessageEmail(error.message));
    return true;

}