import api from "./api";
import type { Category } from "../types/category";

export const getCategories = async (): Promise<Category[]> => {
  const response = await api.get<Category[]>("/Category");
  return response.data;
};

export const createCategory = async (data: {
  name: string;
  imageUrl: string;
}) => {
  const response = await api.post("/Category", data);
  return response.data;
};

export const updateCategory = async (
  id: number,
  data: { name: string; imageUrl: string }
) => {
  const response = await api.put(`/Category/${id}`, data);
  return response.data;
};

export const deleteCategory = async (id: number) => {
  const response = await api.delete(`/Category/${id}`);
  return response.data;
};