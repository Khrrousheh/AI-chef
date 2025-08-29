import { useState } from "react"
import "./IngredientForm.css"

export default function IngredientForms(){
   const [ingredients, setIngredients] = useState([])

    const ingredientsListItems = ingredients.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))

    function signup(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }
    

    return (
        <main>
            <form action={signup} className="add-ingredient-form">
                <input 
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                    autoComplete="off"
                />
                <button>Add ingredient</button>       
            </form>
            {ingredientsListItems.length > 0 ? <section>
                <h2>ingredients list:</h2>
                <ul className="ingredients-list" aria-live="polite">
                    {ingredientsListItems}
                </ul>
                {ingredientsListItems.length > 3 ? <div className="get-recipe-container">
                    <div>
                        <h3>Ready for a recipe?</h3>
                        <p>Generate a recipe from your list of ingredients.</p>
                    </div>
                    <button>Get a recipe</button>
                </div>: null}
            </section>: null}
        </main>
    );
}