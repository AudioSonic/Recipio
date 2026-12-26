import { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";
import "./Recipes.css"
import type { Recipes } from "../types/Recipes";
import { getRecipes } from "../services/RecipeService";
import { useNavigate } from "react-router-dom";

function Recipes(){
    const [recipes, setRecipes] = useState<Recipes[]>([]);

    useEffect(() => {
        async function loadRecipes() {
            const data = await getRecipes();
            setRecipes(data);
        }

        loadRecipes();
    }, []);

    const navigate = useNavigate();

    return(
        <>
        <div className="recipe-overview">
            {
                recipes.map(recipe => (
                    <RecipeCard key={recipe.id} title={recipe.title} imageUrl={recipe.imageUrl}/>
                ))
            }
        </div>
        <button className="add-recipe-button" onClick={() => navigate('/newentry')}>
            +
        </button>
        </>

    )
}

export default Recipes;