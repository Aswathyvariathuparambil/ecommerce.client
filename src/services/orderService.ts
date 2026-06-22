import api from "./api";

export interface CreateOrderItem {
  productId: number;
  quantity: number;
}

export interface CreateOrderRequest {
  userId: number;
  items: CreateOrderItem[];
}

export interface OrderItem {
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  totalAmount: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
}

// Create Order
export const createOrder = async (
  order: CreateOrderRequest
) => {
  const response = await api.post("/Order", order);
  return response.data;
};

// User Orders
export const getUserOrders = async (
  userId: number
) => {
  const response = await api.get(
    `/Order/user/${userId}`
  );
  return response.data;
};

// Single Order
export const getOrderById = async (
  id: number
) => {
  const response = await api.get(
    `/Order/${id}`
  );
  return response.data;
};

// Admin - Get All Orders
export const getAllOrders = async () => {
  const response = await api.get("/Order");
  return response.data;
};

// Admin - Update Order Status
export const updateOrderStatus = async (
  id: number,
  status: string
) => {
  const response = await api.put(
    `/Order/${id}/status`,
    {
      status: status,
    }
  );

  return response.data;
};

// Admin - Delete Order
export const deleteOrder = async (
  id: number
) => {
  const response = await api.delete(
    `/Order/${id}`
  );

  return response.data;
};
export const getDashboardStats =
  async () => {
    const response =
      await api.get(
        "/Order/dashboard/stats"
      );

    return response.data;
  };