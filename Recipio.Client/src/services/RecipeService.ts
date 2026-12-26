import type { Recipe } from "../types/Recipe";
import { API_URL } from "../config/api";

export async function getRecipes(): Promise<Recipe[]>{
    const response = await fetch(`${API_URL}/recipes`);

    if(!response.ok){
        throw new Error("Fehler beim Laden der Rezepte");
    }

    return response.json();
}
