//review API
import apiClient from "./apiClient";

export const getClinicReviews =
  async (clinicId) => {
    const response =
      await apiClient.get(
        `/reviews/clinic/${clinicId}`
      );

    return response.data;
  };

export const createClinicReview =
  async (payload) => {
    const response =
      await apiClient.post(
        "/reviews",
        payload
      );

    return response.data;
  };