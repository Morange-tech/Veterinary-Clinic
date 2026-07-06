import apiClient from "../apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const getProducts = async () => {
  const response = await apiClient.get("/clinic/products");
  return unwrap(response);
};

export const createProduct = async (data) => {
  const response = await apiClient.post("/clinic/products", data);
  return unwrap(response);
};

export const updateProduct = async (id, data) => {
  const response = await apiClient.put(`/clinic/products/${id}`, data);
  return unwrap(response);
};

export const deleteProduct = async (id) => {
  const response = await apiClient.delete(`/clinic/products/${id}`);
  return unwrap(response);
};
