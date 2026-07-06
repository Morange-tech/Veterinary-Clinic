import apiClient from "../apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

const parseDateTime = (rawDate) => {
  if (!rawDate) return { date: "—", time: "—" };
  const d = new Date(rawDate);
  if (isNaN(d.getTime())) {
    return { date: rawDate, time: "—" };
  }
  return {
    date: d.toLocaleDateString(),
    time: d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
};

export const normalizeAppointment = (raw) => {
  if (!raw) return null;
  const rawStatus = String(raw.status || "PENDING").toUpperCase();
  const dateTime = parseDateTime(raw.appointmentDate || raw.appointment_date || raw.date);
  const petName = raw.petName || raw.pet_name || raw.petType || raw.pet_type || "Pet";
  const ownerName = raw.ownerName || raw.owner_name || raw.ownerName || "Owner";
  const reason = raw.reason || raw.service || raw.services?.[0] || "General Care";

  return {
    id: raw.id,
    status: rawStatus,
    appointmentDate: raw.appointmentDate || raw.appointment_date || null,
    appointment_date: raw.appointment_date || raw.appointmentDate || null,
    date: dateTime.date,
    time: dateTime.time,
    petName,
    pet_name: petName,
    ownerName,
    owner_name: ownerName,
    reason,
    service: raw.service || raw.services?.[0] || null,
    services: Array.isArray(raw.services) ? raw.services : raw.service ? [raw.service] : [],
    phone: raw.phone || null,
    notes: raw.notes || null,
    created_at: raw.created_at || null,
    updated_at: raw.updated_at || null,
  };
};

const normalizeList = (data) =>
  (Array.isArray(data) ? data : []).map(normalizeAppointment);

export const getAppointments = async () => {
  const response = await apiClient.get("/clinic/appointments");
  return normalizeList(unwrap(response));
};

export const approveAppointment = async (id) => {
  const response = await apiClient.patch(`/clinic/appointments/${id}/approve`);
  return normalizeAppointment(unwrap(response));
};

export const cancelAppointment = async (id) => {
  const response = await apiClient.patch(`/clinic/appointments/${id}/cancel`);
  return normalizeAppointment(unwrap(response));
};

export const completeAppointment = async (id) => {
  const response = await apiClient.patch(`/clinic/appointments/${id}/complete`);
  return normalizeAppointment(unwrap(response));
};