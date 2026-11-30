export type MealType = "breakfast" | "lunch"

export interface MenuItem {
    id: string,
    name:string,
    description: string;
    price: number;
    image_url?: string;
    category: MealType;
    is_avail: boolean 
}