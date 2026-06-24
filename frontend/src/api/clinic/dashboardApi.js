// api/clinic/dashboardApi.js

import apiClient from "../apiClient";

export const getDashboardStats = async () => {
  const response =
    await apiClient.get(
      "/clinic/dashboard"
    );

  return response.data;
};