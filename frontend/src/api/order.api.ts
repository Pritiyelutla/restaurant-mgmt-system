import api from "./axios"

export const createOrder = async(payload: any) =>{
    const response = await api.post("/orders", payload);
    return response.data;
}