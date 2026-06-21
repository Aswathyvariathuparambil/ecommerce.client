import api from './api';
export interface CreateOrderItem {
    productId: number;
    quantity: number;
}

export interface CreateOrderRequest {
    userId: number;
    items: CreateOrderItem[];
}

export const createOrder = async (order: CreateOrderRequest) => {
    const response = await api.post("/Order", order);
    return response.data;
};

export const getUserOrders = async (userId: number) => {
    const response = await api.get(`/Order/user/${userId}`);
    return response.data;
};

export const getOrderById = async (id: number) => {
    const response = await api.get(`/Order/${id}`);
    return response.data;
};