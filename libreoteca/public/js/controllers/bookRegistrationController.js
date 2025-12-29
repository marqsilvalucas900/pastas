import { addBook } from "../services/bookService.js";
import { getAllCategoriesOnce } from "../services/categoryService.js";

const bookForm = document.getElementById('bookForm');
const feedbackMessage = document.getElementById('feedbackMessage');
const categorySelect = document.getElementById('category');

// Load categories dynamically
async function loadCategories() {
    if (!categorySelect) return;
    try {
        const categories = await getAllCategoriesOnce();
        
        // Clear existing options except the first one
        categorySelect.innerHTML = '<option value="">Selecione uma categoria</option>';
        
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.id;
            option.textContent = cat.name;
            categorySelect.appendChild(option);
        });
    } catch (error) {
        console.error("Erro ao carregar categorias:", error);
        categorySelect.innerHTML = '<option value="">Erro ao carregar</option>';
    }
}

loadCategories();

if (bookForm) {
    bookForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Hide previous feedback
        feedbackMessage.style.display = 'none';
        feedbackMessage.className = 'feedback-message';
        
        // Gather data
        const formData = new FormData(bookForm);
        
        // Parse numbers
        let categoryVal = formData.get('category');
        // If category is numeric string, convert to number to match request example (category: 1)
        if (!isNaN(categoryVal)) {
            categoryVal = parseInt(categoryVal, 10);
        }

        const bookData = {
            autor: formData.get('autor'), // user example key: "autor" (was "autor" in my code too)
            category: categoryVal,
            downloadLink: formData.get('downloadLink'),
            downloadQtd: 1000, // User requested specific structure with 1000. I'll use 1000 as requested for the structure.
            imgLink: formData.get('imgLink'),
            pages: parseInt(formData.get('pages'), 10) || 0,
            title: formData.get('title')
        };
        
        const submitBtn = bookForm.querySelector('.btn-submit');
        const originalBtnText = submitBtn.innerHTML;
        
        try {
            // Disable button and show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Salvando...';
            
            await addBook(bookData);
            
            // Success feedback
            feedbackMessage.textContent = 'Livro cadastrado com sucesso! Redirecionando...';
            feedbackMessage.classList.add('success');
            feedbackMessage.style.display = 'block';
            
            // Clear form
            bookForm.reset();
            
            // Redirect after 2 seconds
            setTimeout(() => {
                window.location.href = 'biblioteca.html';
            }, 2000);
            
        } catch (error) {
            console.error("Erro ao salvar livro:", error);
            
            // Error feedback
            feedbackMessage.textContent = 'Erro ao cadastrar livro. Tente novamente.';
            feedbackMessage.classList.add('error');
            feedbackMessage.style.display = 'block';
            
            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    });
}
