import apiClient from "./apiClient";

export const getAvailability = async (centerId) => {
  const response = await apiClient.get(
    `/appointments/availability/${centerId}`
  );

  return response.data;
 
  // MOCK data
 /*  return [
    {
      date: "2026-06-20",
      remaining: 5,
    },
    {
      date: "2026-06-21",
      remaining: 3,
    },
    {
      date: "2026-06-22",
      remaining: 0,
    },
    {
      date: "2026-06-25",
      remaining: 2,
    },
    {
      date: "2026-06-27",
      remaining: 7,
    },

  ]; */

};

export const createAppointment = async (payload) => {
  try {
  const response = await apiClient.post(
    "/appointments",
    payload
  );

  return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data.message ||
      error.message
    );
  }
};

export const getAppointments = async () => {
  const response = await apiClient.get(
    "/appointments"
  );

  return response.data;
};

export const getUpcomingAppointment = async () => {
  const response = await apiClient.get(
    "/appointments/upcoming"
  );

  return response.data;
};