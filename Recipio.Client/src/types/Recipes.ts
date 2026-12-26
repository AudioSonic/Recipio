export interface Recipes {
    id: number,
    title: string,
    imageUrl: string | "",
    category: number,
    sourceUrl: string  | null,
    instructions: string
}