export type Country = "INDIA" | "USA";

export interface MenuItem{
    itemName: string;
    price:number;
}

export interface CreateRestaurantPayload{
    name: string;
    cuisine: string;
    country: Country;
    menu: MenuItem[];
}