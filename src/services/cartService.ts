import api from "./api";
import type { CartItem } from "../types/cart";

export const getCart = async (
  userId: number
): Promise<CartItem[]> => {
  const response = await api.get(
    `/Cart?userId=${userId}`
  );

  return response.data;
};

export const addToCart = async (
  userId: number,
  productId: number,
  quantity = 1
) => {
  const response = await api.post("/Cart", {
    userId,
    productId,
    quantity,
  });

  return response.data;
};

export const updateQuantity = async (
  cartItemId: number,
  quantity: number
) => {
  const response = await api.put(
    `/Cart/${cartItemId}`,
    { quantity }
  );

  return response.data;
};

export const removeItem = async (
  cartItemId: number
) => {
  const response = await api.delete(
    `/Cart/${cartItemId}`
  );

  return response.data;
};