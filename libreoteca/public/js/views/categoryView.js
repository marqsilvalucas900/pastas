export function renderCategories(categories, onCategoryClick) {
    const element = document.querySelector('.category-list');
    
    // Keep the "Todos os Livros" item and clear the rest
    const allBooksItem = element.querySelector('[data-category="all"]');
    element.innerHTML = '';
    
    if (allBooksItem) {
        element.appendChild(allBooksItem);
    }

    // Render categories from database
    categories.forEach((category) => {
        const li = document.createElement('li');
        li.classList.add('category-item');
        li.setAttribute('data-category', category.id);
        
        const icon = document.createElement('i');
        icon.classList.add('fas', 'fa-tag');
        
        li.appendChild(icon);
        li.appendChild(document.createTextNode(category.name));
        
        li.addEventListener('click', () => {
            // Remove active class from all items
            document.querySelectorAll('.category-item').forEach(item => {
                item.classList.remove('active');
            });
            // Add active class to clicked item
            li.classList.add('active');
            // Call the callback with category id
            onCategoryClick(category.id);
        });
        
        element.appendChild(li);
    });
}
