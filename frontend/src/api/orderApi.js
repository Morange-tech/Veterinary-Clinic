import apiClient from "./apiClient";

export const createOrder = async (payload) => {
  const response = await apiClient.post("/orders", payload);
  return response.data;
};

export const getOrders = async () => {
  const response = await apiClient.get("/orders");
  return response.data?.data || response.data; // 🟢 Prévient le crash de RecentOrders
};

export const getOrder = async (id) => {
  const response = await apiClient.get(`/orders/${id}`);
  return response.data?.data || response.data;
};
