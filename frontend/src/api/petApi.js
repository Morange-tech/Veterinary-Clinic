import apiClient from "./apiClient";

export const getPetCategories = async () => {
  const response = await apiClient.get("/pet-categories");
  return response.data.data;
};

export const getPets = async () => {
  const response = await apiClient.get("/pets");
  return response.data.data;
};

export const getPetById = async (id) => {
  const response = await apiClient.get(`/pets/${id}`);
  return response.data.data;
};

export const createPet = async (formDataPayload) => {
  const response = await apiClient.post("/pets", formDataPayload, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return response.data;
};

export const updatePet = async (id, formDataPayload) => {
  // 🟢 Modification stratégique : .post avec simulation PUT pour téléverser les fichiers
  const response = await apiClient.post(`/pets/${id}`, formDataPayload, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return response.data?.data || response.data;
};

export const deletePet = async (id) => {
  const response = await apiClient.delete(`/pets/${id}`);
  return response.data?.data || response.data;
};
