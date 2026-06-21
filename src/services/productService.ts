import api from "./api";
import type { Product } from "../types/product";

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get("/products");
  return response.data.data;
};

export const getProductById = async (
  id: number
): Promise<Product> => {
  const response = await api.get(`/products/${id}`);
  return response.data.data;
};

export const getProductsByCategory = async (
  categoryId: number
): Promise<Product[]> => {
  const response = await api.get(
    `/products/category/${categoryId}`
  );

  return response.data.data;
};

export const createProduct = async (
  product: FormData
) => {
  const response = await api.post("/products", product, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data.data;
};

export const updateProduct = async (
  id: number,
  product: FormData
) => {
  const response = await api.put(
    `/products/${id}`,
    product,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data.data;
};

export const deleteProduct = async (id: number) => {
  const response = await api.delete(`/products/${id}`);
  return response.data.data;
};