import apiClient from "./apiClient";

export const getCart = async () => {
  const response = await apiClient.get("/cart");
  return response.data?.data || response.data; // 🟢 Sécurisé
};

export const addToCart = async (productId, quantity) => {
  const response = await apiClient.post("/cart", { productId, quantity });
  return response.data?.data || response.data;
};

export const removeFromCart = async (id) => {
  const response = await apiClient.delete(`/cart/${id}`);
  return response.data?.data || response.data;
};
