import apiClient from "./apiClient";

export const getNotifications = async () => {
  const response = await apiClient.get(
    "/notifications"
  );

  return response.data;
};
/* export const getRecentNotifications =
  async () => {
    const response =
      await apiClient.get(
        "/notifications/recent"
      );

    return response.data;
  }; */

export const markNotificationAsRead =
  async (id) => {
    const response = await apiClient.patch(
      `/notifications/${id}/read`
    );

    return response.data;
  };

export const markAllNotificationsAsRead =
  async () => {
    const response = await apiClient.patch(
      "/notifications/read-all"
    );

    return response.data;
  };