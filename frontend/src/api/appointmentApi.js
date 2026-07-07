import apiClient from "./apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

const toTitleCase = (value) => {
  const str = String(value || "").toLowerCase();
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
};

export const normalizeAppointment = (raw) => {
  if (!raw) return null;
  const rawStatus = toTitleCase(raw.status || "PENDING");
  return {
    id: raw.id,
    status: rawStatus,
    appointmentDate: raw.appointmentDate || raw.appointment_date || null,
    preferred_period: raw.preferred_period || raw.preferredPeriod || "",
    PrefferedPeriod: raw.PrefferedPeriod || "",
    service: raw.service || raw.services?.[0] || null,
    services: Array.isArray(raw.services) ? raw.services : raw.service ? [raw.service] : [],
    petType: raw.petType || raw.pet_type || raw.pet_name || null,
    pet_type: raw.pet_type || raw.petType || null,
    breed: raw.breed || null,
    ownerName: raw.ownerName || raw.owner_name || null,
    phone: raw.phone || null,
    notes: raw.notes || null,
    created_at: raw.created_at || null,
    updated_at: raw.updated_at || null,
  };
};

const normalizeList = (data) =>
  (Array.isArray(data) ? data : []).map(normalizeAppointment);

export const getAvailability = async (centerId) => {
  const response = await apiClient.get(`/appointments/availability/${centerId}`);
  return unwrap(response);
};

const toSnakeCasePayload = (payload) => {
  if (!payload || typeof payload !== "object") return payload;
  return {
    center_id: payload.centerId ?? payload.center_id ?? null,
    centerId: payload.centerId ?? payload.center_id ?? null,
    appointment_date: payload.appointmentDate ?? payload.appointment_date ?? null,
    appointmentDate: payload.appointmentDate ?? payload.appointment_date ?? null,
    preferred_period: payload.preferred_period ?? payload.PrefferedPeriod ?? payload.preferredPeriod ?? null,
    PrefferedPeriod: payload.PrefferedPeriod ?? payload.preferred_period ?? null,
    pet_id: payload.pet_id ?? payload.petId ?? null,
    petId: payload.pet_id ?? payload.petId ?? null,
    pet_type: payload.petType ?? payload.pet_type ?? null,
    petType: payload.petType ?? payload.pet_type ?? null,
    breed: payload.breed ?? null,
    age: payload.age ?? null,
    weight: payload.weight ?? null,
    services: payload.services ?? null,
    notes: payload.notes ?? null,
  };
};

export const createAppointment = async (payload) => {
  try {
    const response = await apiClient.post("/appointments", toSnakeCasePayload(payload));
    return normalizeAppointment(unwrap(response));
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

export const getAppointments = async (status = null) => {
  const params = status ? { status } : {};
  const response = await apiClient.get("/appointments", { params });
  return normalizeList(unwrap(response));
};
export const getAppointmentsByPet = async (petId) => {
  const response = await apiClient.get(`/pets/${petId}/appointments`);
  const data = unwrap(response); // Cleans up the nested .data wrapper
  
  // Loops through the array and normalizes every single appointment object
  return (Array.isArray(data) ? data : []).map(normalizeAppointment);
};


export const getUpcomingAppointment = async () => {
  const response = await apiClient.get("/appointments/upcoming");
  return normalizeAppointment(unwrap(response));
};