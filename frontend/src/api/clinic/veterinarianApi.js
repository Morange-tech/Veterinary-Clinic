import apiClient from "../apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const getVeterinarians = async () => {
  const response = await apiClient.get("/clinic/veterinarians");
  return unwrap(response);
};

export const createVeterinarian = async (data) => {
  const response = await apiClient.post("/clinic/veterinarians", data);
  return unwrap(response);
};

export const updateVeterinarian = async (id, data) => {
  const response = await apiClient.put(`/clinic/veterinarians/${id}`, data);
  return unwrap(response);
};

export const deleteVeterinarian = async (id) => {
  const response = await apiClient.delete(`/clinic/veterinarians/${id}`);
  return unwrap(response);
};
