import apiClient from "./apiClient";

export const getProducts = async () => {
  const response =
    await apiClient.get("/products");

  return response.data;
};

export const getProduct = async (id) => {
  const response =
    await apiClient.get(`/products/${id}`);

  return response.data;
};

export const getCategories = async () => {
  const response =
    await apiClient.get(
      "/product-categories"
    );

  return response.data;
};