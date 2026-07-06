import apiClient from "../apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const getReviews = async () => {
  const response = await apiClient.get("/reviews");
  return unwrap(response);
};

export const getReviewById = async (id) => {
  const response = await apiClient.get(`/reviews/${id}`);
  return unwrap(response);
};

export const hideReview = async (id) => {
  const response = await apiClient.patch(`/reviews/${id}/hide`);
  return unwrap(response);
};

export const showReview = async (id) => {
  const response = await apiClient.patch(`/reviews/${id}/show`);
  return unwrap(response);
};

export const deleteReview = async (id) => {
  const response = await apiClient.delete(`/reviews/${id}`);
  return unwrap(response);
};
