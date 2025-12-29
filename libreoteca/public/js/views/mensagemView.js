
export function renderErrorMessageEmail(message) {
    //se existe uma mensagem sendo exibida, remove o span antes de adiciona-lo navamente
    const messageContainer = document.getElementById("messageContainerEmail");
    if (!messageContainer) return; // verifica se o elemento existe
    
    const existingSpan = messageContainer.querySelector('span');
    if (existingSpan) {
        existingSpan.remove();
    }
    messageContainer.innerHTML = `<span class="messageError">${message}</span>`;
}


export function renderErrorMessagePassword(message) {
    //se existe uma mensagem sendo exibida, remove o span antes de adiciona-lo navamente
    const messageContainer = document.getElementById("messageContainerPassword");
    if (!messageContainer) return; // verifica se o elemento existe
    
    const existingSpan = messageContainer.querySelector('span');
    if (existingSpan) {
        existingSpan.remove();
    }
    messageContainer.innerHTML = `<span class="messageError">${message}</span>`;
}


export function renderSuccessMessage(message) {
    //exibe um alerta verde
    const messageContainer = document.getElementById("messageContainer");
    if (!messageContainer) return; // verifica se o elemento existe
    
    messageContainer.innerHTML = `<span class="messageSuccess">${message}</span>`;
}


export function renderErrorMessage(message) {
    //exibe um alerta no final do formulario avisando que email ou senha estão incorretos
    const messageContainer = document.getElementById("messageContainer");
    if (!messageContainer) return; // verifica se o elemento existe
    
    messageContainer.innerHTML = `<span class="messageError">${message}</span>`;
}