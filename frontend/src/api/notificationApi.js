import apiClient from "./apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const normalizeNotification = (raw) => {
  if (!raw) return null;
  return {
    id: raw.id,
    title: raw.title || raw.subject || "Notification",
    message: raw.message || raw.body || raw.content || "",
    read: Boolean(raw.read || raw.is_read || raw.seen),
    type: raw.type || "general",
    created_at: raw.created_at || raw.date || null,
    updated_at: raw.updated_at || null,
  };
};

const normalizeList = (data) =>
  (Array.isArray(data) ? data : []).map(normalizeNotification);

export const getNotifications = async () => {
  const response = await apiClient.get("/notifications");
  return normalizeList(unwrap(response));
};

export const getRecentNotifications = async () => {
  const response = await apiClient.get("/notifications/recent");
  return normalizeList(unwrap(response));
};

export const markNotificationAsRead = async (id) => {
  const response = await apiClient.patch(`/notifications/${id}/read`);
  return normalizeNotification(unwrap(response));
};

export const markAllNotificationsAsRead = async () => {
  const response = await apiClient.patch("/notifications/read-all");
  return unwrap(response);
};
