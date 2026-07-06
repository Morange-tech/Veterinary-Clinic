import apiClient from "./apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const normalizeCenter = (raw) => {
  if (!raw) return null;
  return {
    id: raw.id,
    name: raw.name || "Center",
    address: raw.address || null,
    city: raw.city || null,
    phone: raw.phone || null,
    email: raw.email || null,
    image: raw.image || raw.image_url || null,
    image_url: raw.image_url || raw.image || null,
    opening_time: raw.opening_time || null,
    closing_time: raw.closing_time || null,
    created_at: raw.created_at || null,
    updated_at: raw.updated_at || null,
  };
};

export const getCenters = async (search = "") => {
  const response = await apiClient.get("/centers", {
    params: { search },
  });
  const data = unwrap(response);
  return (Array.isArray(data) ? data : []).map(normalizeCenter);
};
