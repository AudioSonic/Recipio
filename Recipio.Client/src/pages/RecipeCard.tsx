import "./RecipeCard.css"
import StarIcon from "./icons/StarIcon";
import { useState } from "react";

type Recipe = {
    imageUrl: string,
    title: string,
}

function RecipeCard(props: Recipe){
    const [isFavorite, setFavorite] = useState(false);

    return(
    <div className="recipe-card">
        <div className="recipe-image-container">
            <img src={props.imageUrl} alt={props.title} />

            <button onClick={() => setFavorite(isFavorite => !isFavorite)}>
                <StarIcon filled={isFavorite} />
            </button>
        </div>

        <div className="recipe-card-content">
            <span>{props.title}</span>
        </div>
    </div>
    )
}

export default RecipeCard;