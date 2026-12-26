import type { Recipe } from "../types/Recipe";
import { apiFetch } from "./ApiClient";

export async function getRecipes(): Promise<Recipe[]>{
    const response = await apiFetch(`/recipes`);

    if(!response.ok){
        throw new Error("Fehler beim Laden der Rezepte");
    }

    return response.json();
}
