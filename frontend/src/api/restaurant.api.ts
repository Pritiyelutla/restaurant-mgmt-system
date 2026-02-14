import api from "./axios"

export interface CreateRestaurantPayload{
    name: string;
    cuisine: string;
    country: string;
}

export const getRestaurants = async () =>{
    const response = await api.get("/restaurants");
    return response.data;
}

export const createRestaurant = async (payload: CreateRestaurantPayload) => {
    const res = await api.post('/restaurants',payload);
    return res.data;
}
