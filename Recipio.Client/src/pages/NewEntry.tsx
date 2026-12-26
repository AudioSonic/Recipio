import "./NewEntry.css"
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import type { Ingredient } from "../types/Ingredient";
import { parseIngredients } from "../assets/utils/ParseIngredients";
import { apiFetch } from "../services/ApiClient";

function NewEntry() {
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [category, setCategory] = useState(0);
    const [sourceUrl, setSourceUrl] = useState('');
    const [instructions, setInstructions] = useState('');
    const [ingredientText, setIngredientText] = useState('');
    const [ingredients, setIngredients] = useState<Ingredient[]>([]);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const recipe = {
        title,
        imageUrl: imageUrl || null,
        category,
        sourceUrl: sourceUrl || null,
        instructions,
        isFavorite: false,
        ingredients: ingredients.map(ingredient => ({
            name: ingredient.name,
            amount: ingredient.amount || null,
            unit: ingredient.unit || null
        }))
    };

    try {
        const response = await apiFetch(
            `/Recipes`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(recipe)
            }
        );

        if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(
                `HTTP ${response.status}: ${errorMessage}`
            );
        }

        navigate('/recipes');

    } catch (error) {
        console.error(error);
    }
}

    const parsedIngredients = parseIngredients(ingredientText);
    return (
        <div className="new-entry">

            <div className="section">
                <button
                    className="btn"
                    type="button"
                    onClick={() => navigate('/recipes')}
                >
                    Zurück
                </button>
            </div>

            <form onSubmit={handleSubmit}>

                <div className="new-entry-main-content">

                    <div className="section">
                        <label htmlFor="imageUrl">Rezeptbild</label>

                        <input
                            id="imageUrl"
                            className="img-source-input"
                            type="url"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            placeholder="URL zu einem Bild"
                        />

                        {imageUrl && (
                            <img
                                className="new-entry-image"
                                src={imageUrl}
                                alt="Rezeptvorschau"
                            />
                        )}
                    </div>

                    <div className="section">
                        <label htmlFor="title">Name des Rezepts</label>

                        <input
                            id="title"
                            className="new-entry-input"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="z.B. Pelmeni"
                            required
                        />
                    </div>

                    <div className="section">
                        <label htmlFor="sourceUrl">Quelle</label>

                        <input
                            id="sourceUrl"
                            className="source-input"
                            type="url"
                            value={sourceUrl}
                            onChange={(e) => setSourceUrl(e.target.value)}
                            placeholder="z.B. https://www.chefkoch.de/"
                        />
                    </div>

                    <div className="section">
                        <label htmlFor="category">Kategorie</label>      
                        <select 
                        value={category}
                        onChange={(e) => setCategory(Number(e.target.value))}>
                            <option value={0}>Frühstück</option>
                            <option value={1}>Mittagessen</option>
                            <option value={2}>Abendessen</option>
                            <option value={3}>Dessert</option>
                            <option value={4}>Snack</option>
                            <option value={5}>Weitere</option>
                        </select>                  
                    </div>

                    <div className="section">
                        <label htmlFor="ingredientText">Zutaten</label>

                        <textarea
                            id="ingredientText"
                            className="ingredient-area"
                            value={ingredientText}
                            onChange={(e) => setIngredientText(e.target.value)}
                            placeholder="z.B. 200 g Milch"
                        />

                        <button className="btn" type="button" onClick={() => setIngredients(parsedIngredients)}>
                            Zutaten übernehmen
                        </button>

                        {ingredients.map(ingredient => 
                        <div className="ingredient-item" key={ingredient.id}>
                            <div>
                                <span>{ingredient.amount > 0 ? ingredient.amount : ''}</span>
                                <span>{ingredient.unit}</span>
                            </div>
                            <span>{ingredient.name}</span>
                        </div>
                        )}
                        
                    </div>

                    <div className="section">
                        <label htmlFor="instructions">Zubereitung</label>

                        <textarea
                            id="instructions"
                            className="instruction-area"
                            value={instructions}
                            onChange={(e) => setInstructions(e.target.value)}
                            placeholder="z.B. 1. Das Gemüse waschen."
                        />
                    </div>

                </div>

                <div className="section">
                    <button
                        className="btn"
                        id="save-recipe-button"
                        type="submit"
                    >
                        Rezept speichern
                    </button>
                </div>

            </form>
        </div>
    );
}

export default NewEntry;
