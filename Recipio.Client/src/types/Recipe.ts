export interface Recipe {
    id: number,
    title: string,
    imageUrl: string | "",
    category: number,
    sourceUrl: string  | null,
    instructions: string
}
