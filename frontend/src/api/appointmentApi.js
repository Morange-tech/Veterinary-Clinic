import apiClient from "./apiClient";

export const getAvailability = async (centerId) => {
  const response = await apiClient.get(`/appointments/availability/${centerId}`);
  return response.data?.data || response.data;
};

export const createAppointment = async (payload) => {
  try {
    const response = await apiClient.post("/appointments", payload);
    return response.data?.data || response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

export const getAppointments = async () => {
  const response = await apiClient.get("/appointments");
  return response.data?.data || response.data;
};

export const getUpcomingAppointment = async () => {
  const response = await apiClient.get("/appointments/upcoming");
  return response.data?.data || response.data;
};