import { getAllCategoriesOnce } from "../services/categoryService.js";
import { renderCategories } from "../views/categoryView.js";


export async function listCategories(db, onCategorySelect) {
    const categories = await getAllCategoriesOnce();
    
    renderCategories(categories, onCategorySelect);
    
    return categories;
}
