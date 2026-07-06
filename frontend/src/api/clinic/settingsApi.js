import apiClient from "../apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const getClinicSettings = async () => {
  const response = await apiClient.get("/clinic/settings");
  return unwrap(response);
};

export const updateClinicSettings = async (data) => {
  const response = await apiClient.put("/clinic/settings", data);
  return unwrap(response);
};

export const changePassword = async (data) => {
  const response = await apiClient.put("/clinic/change-password", data);
  return unwrap(response);
};

export const getAccountSettings = async () => {
  const response = await apiClient.get("/users/profile");
  return unwrap(response);
};

export const updateAccountSettings = async (data) => {
  const response = await apiClient.put("/users/profile", data);
  return unwrap(response);
};
