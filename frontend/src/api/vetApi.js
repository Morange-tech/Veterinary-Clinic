import apiClient from "./apiClient";

export const getClinics = async () => {
  const response = await apiClient.get("/clinics");
  return response.data?.data || response.data; // 🟢 Aligné
};

export const getClinicDetails = async (clinicId) => {
  const response = await apiClient.get(`/clinics/${clinicId}`);
  return response.data?.data || response.data;
};
