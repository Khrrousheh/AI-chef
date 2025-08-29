import './IngredientsList.css'

export default function IngredientsList(props){
    
    const ingredientsListItems = props.ListItems.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))

    
    return (
        <>
        {
            ingredientsListItems.length > 0 ?
                <section>
                    <h2>Ingredients on hand:</h2>
                    <ul className="ingredients-list" aria-live="polite">{ingredientsListItems}</ul>
                </section>
                : null
        }
        </>
    )
}