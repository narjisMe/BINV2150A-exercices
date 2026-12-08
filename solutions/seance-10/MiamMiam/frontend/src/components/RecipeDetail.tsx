import type { Recipe } from "../models/recipe";

interface RecipeDetailProps{
    recipe: Recipe;
}

function RecipeDetail({recipe} : RecipeDetailProps){
    return(
        <div>
            <h2>{recipe.title}</h2>
            <p>{recipe.description}</p>
            <p>Préparation : {recipe.prepTime} min, cuisson : {recipe.cookTime} min</p>
            <p>Pour {recipe.servings} personnes</p>

            <h3>Ingrédients</h3>
            <ul>
                {recipe.ingredients.map((ingredient) => (
                <li key={ingredient.name}>
                    {ingredient.quantity} {ingredient.unit} {ingredient.name}
                </li>
                ))}
            </ul>

            <h3>Etapes</h3>
            <ol>
                {recipe.steps.map((step, index)=> (
                    <li key={index}>{step}</li>
                ))}
            </ol>
        </div>
    );
}

export default RecipeDetail;