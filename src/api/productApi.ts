import axios from "../config/axios";
import type { Product } from "../types/product";

/**
 * Query parameters for product listing API
 */
export interface ProductQueryParams {
  search?: string;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  pageSize?: number;
}

/**
 * Generic API response wrapper (matches backend ApiResponse<T>)
 */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

/**
 * Paginated response structure (IMPORTANT for real apps)
 */
export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Get products with filters + pagination
 */
export const getProducts = async (
  params: ProductQueryParams
): Promise<PaginatedResult<Product>> => {
  try {
    const response = await axios.get<ApiResponse<PaginatedResult<Product>>>(
      "/products",
      { params }
    );

    return response.data.data;
  } catch (error: any) {
    console.error("Error fetching products:", error);

    throw new Error(
      error?.response?.data?.message || "Failed to fetch products"
    );
  }
};