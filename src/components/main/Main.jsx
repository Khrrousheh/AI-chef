import { useState } from "react";
import IngredientForms from "../form/IngredientForm";
import IngredientsList from "../IngredientsList/IngredientsList";
import RecipePopup from "../recipe/gerRecipePopup/GetRecipe";
import './Main.css'


export default function Main() {
    const [ingredients, setIngredients] = useState(["all the main spices", "pasta", "ground beef", "tomato paste"])

    const ingredientsListItems = ingredients.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))

    return (
        <main>

            <IngredientForms submissionState={setIngredients} />

            <IngredientsList ListItems={ingredients}/>

            {ingredientsListItems.length > 3 ?
                <RecipePopup ListItems={ingredients}/>
            : null}
            
        </main>
    )
}