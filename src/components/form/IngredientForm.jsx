import { useState } from "react"
import "./IngredientForm.css"

export default function IngredientForms(props) {
    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        props.submissionState(prevIngredients => [...prevIngredients, newIngredient])
    }

    return (
        <form action={addIngredient} className="add-ingredient-form">
            <input
                type="text"
                placeholder="e.g. oregano"
                aria-label="Add ingredient"
                name="ingredient"
                autoComplete="off"
            />
            <button>Add ingredient</button>
        </form>
    );
}