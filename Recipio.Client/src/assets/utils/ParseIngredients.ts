import type { Ingredient } from "../../types/Ingredient";

export function parseIngredients(text: string): Ingredient[] {
        //Text anhand von Umbrüchen aufteilen
        const lines = text.split(/\r?\n/);

        //Aufzählungszeichen entfernen
        const cleanedLines = lines.map(line => 
            line.replace(/^[\s\-•*]+/, '').trim()
        );

        //Leere Zeilen entfernen
        const ingredientList = cleanedLines.filter(line => line.length > 0); 

        //Menge, Einheit und Name erkennen
        const ingredients: Ingredient[] = [];
        const regex = /^(\d+(?:[.,]\d+)?)\s*([a-zA-Z]+)?\s+(.+)$/;
        ingredientList.forEach(line => {
        const match = line.match(regex);

            if(match) {
                ingredients.push({
                    id: crypto.randomUUID(),
                    recipeId: crypto.randomUUID(),
                    amount: Number(match[1].replace(',', '.')),
                    unit: match[2] ?? '',
                    name: match[3].trim()
                });
            }
            else{
                ingredients.push({
                    id: crypto.randomUUID(),
                    recipeId: crypto.randomUUID(),
                    amount: 0,
                    unit: '',
                    name: line
                });
            }
        })

        // Ingredient-Objekte zurückgeben
        return ingredients;
}