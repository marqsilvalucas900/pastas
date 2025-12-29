
export function validateEmail(email) {
    if (!email) {
        throw new Error("Email vazio! Preencha o campo");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new Error("Email inválido");
    }

    return email;
}

export function validatePassword(password) {
    if (password.length < 6) {
        throw new Error("Senha deve ter pelo menos 6 caracteres");
    }
    return password;
}
