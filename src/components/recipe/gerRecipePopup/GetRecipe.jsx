import { useState } from "react";
import SuggestedRecipe from "../suggestedRecipe/SuggestedRecipe";
import "./GetRecipe.css";


export default function RecipePopup(props) {

    const [showRecipe, setShowRecipe] = useState(false)

    function showRecipeToggle() {
        setShowRecipe(prevState => !prevState)
    }


    return (
        <>
        <div className="get-recipe-container">
                <div>
                    <h3>Ready for a recipe?</h3>
                    <p>Generate a recipe from your list of ingredients.</p>
                    <button onClick={showRecipeToggle}>Show Recipe</button>
                </div>
        </div>
        {showRecipe ? 
        <SuggestedRecipe ListItems={props.ListItems}/>
        : null }
        </>
    );
}