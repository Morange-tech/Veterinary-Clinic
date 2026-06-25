import apiClient from "./apiClient";

export const getClinicReviews = async (clinicId) => {
  const response = await apiClient.get(`/reviews/clinic/${clinicId}`);
  // Renvoie le tableau d'avis sécurisé
  return response.data?.data || response.data;
};

export const createClinicReview = async (payload) => {
  const response = await apiClient.post("/reviews", payload);
  return response.data?.data || response.data;
};
