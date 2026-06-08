import apiClient from "./apiClient";

export const getPetCategories = async () => {
  const response = await apiClient.get("/pet-categories");
  return response.data;
};

export const getPets = async () => {
  const response = await apiClient.get("/pets");
  return response.data;
};

export const getPetById = async (id) => {
  const response = await apiClient.get(`/pets/${id}`);
  return response.data;
};

export const createPet = async (data) => {
  const response = await apiClient.post(
    "/pets",
    data
  );

  return response.data;
};

export const updatePet = async (
  id,
  data
) => {
  const response = await apiClient.put(
    `/pets/${id}`,
    data
  );

  return response.data;
};

export const deletePet = async (id) => {
  const response = await apiClient.delete(
    `/pets/${id}`
  );

  return response.data;
};