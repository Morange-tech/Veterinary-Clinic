import apiClient from "../apiClient";

export const getAppointments =
async () => {
  const response =
    await apiClient.get(
      "/clinic/appointments"
    );

  return response.data;
};

export const approveAppointment =
async (id) => {
  const response =
    await apiClient.patch(
      `/clinic/appointments/${id}/approve`
    );

  return response.data;
};

export const cancelAppointment =
async (id) => {
  const response =
    await apiClient.patch(
      `/clinic/appointments/${id}/cancel`
    );

  return response.data;
};

export const completeAppointment =
async (id) => {
  const response =
    await apiClient.patch(
      `/clinic/appointments/${id}/complete`
    );

  return response.data;
};