// Admin clinic management API.
// Mock data is used for the UI build; import apiClient from "../apiClient" and wire these endpoints when the backend is ready.

const mockClinics = [
  {
    id: 1,
    name: "VetCare Bonanjo",
    address: "Rue Bonanjo, Douala",
    manager: "Dr. Acha Leontine",
    contact: "+237 677 123 456",
    email: "bonanjo@vetcare.cm",
    created_at: "2024-03-15",
    status: "active",
    city: "Douala",
    description: "Full-service veterinary clinic in the heart of Bonanjo.",
    opening_time: "08:00",
    closing_time: "18:00",
    appointment_duration: 30,
    logo_url: "https://placehold.co/80x80/00A97C/FFFFFF?text=VC",
    appointments_count: 198,
    products_count: 42,
    orders_count: 76,
    clients_count: 312,
    revenue: 2450000,
  },
  {
    id: 2,
    name: "VetCare Yaoundé",
    address: "Boulevard de la Liberté, Yaoundé",
    manager: "Dr. Jean-Paul Nkeng",
    contact: "+237 699 234 567",
    email: "yaounde@vetcare.cm",
    created_at: "2024-04-02",
    status: "active",
    city: "Yaoundé",
    description: "Modern veterinary center offering 24/7 emergency care.",
    opening_time: "07:00",
    closing_time: "20:00",
    appointment_duration: 45,
    logo_url: "https://placehold.co/80x80/4BAF69/FFFFFF?text=VC",
    appointments_count: 176,
    products_count: 38,
    orders_count: 64,
    clients_count: 278,
    revenue: 1890000,
  },
  {
    id: 3,
    name: "VetCare Bonabert",
    address: "Ancien Route, Bonaberi",
    manager: "Dr. Fatou Mbah",
    contact: "+237 666 345 678",
    email: "bonaberi@vetcare.cm",
    created_at: "2024-05-18",
    status: "active",
    city: "Douala",
    description: "Community-focused clinic specializing in small animals.",
    opening_time: "09:00",
    closing_time: "17:00",
    appointment_duration: 30,
    logo_url: "https://placehold.co/80x80/0EA5E9/FFFFFF?text=VC",
    appointments_count: 145,
    products_count: 29,
    orders_count: 51,
    clients_count: 198,
    revenue: 1520000,
  },
  {
    id: 4,
    name: "VetCare Bafoussam",
    address: "Rue des Cliniques, Bafoussam",
    manager: "Dr. Emile Kuate",
    contact: "+237 677 456 789",
    email: "bafoussam@vetcare.cm",
    created_at: "2024-06-10",
    status: "inactive",
    city: "Bafoussam",
    description: "Previously active clinic now under review.",
    opening_time: "08:00",
    closing_time: "18:00",
    appointment_duration: 30,
    logo_url: "https://placehold.co/80x80/94A3B8/FFFFFF?text=VC",
    appointments_count: 0,
    products_count: 12,
    orders_count: 0,
    clients_count: 0,
    revenue: 0,
  },
  {
    id: 5,
    name: "VetCare Limbe",
    address: "Down Beach, Limbe",
    manager: "Dr. Mercy Tata",
    contact: "+237 699 567 890",
    email: "limbe@vetcare.cm",
    created_at: "2024-07-22",
    status: "active",
    city: "Limbe",
    description: "Coastal veterinary clinic with aquatic animal expertise.",
    opening_time: "08:30",
    closing_time: "17:30",
    appointment_duration: 30,
    logo_url: "https://placehold.co/80x80/F59E0B/FFFFFF?text=VC",
    appointments_count: 92,
    products_count: 21,
    orders_count: 34,
    clients_count: 145,
    revenue: 980000,
  },
  {
    id: 6,
    name: "VetCare Bamenda",
    address: "Commercial Avenue, Bamenda",
    manager: "Dr. Blessing Ndi",
    contact: "+237 666 678 901",
    email: "bamenda@vetcare.cm",
    created_at: "2024-08-05",
    status: "inactive",
    city: "Bamenda",
    description: "Clinic temporarily deactivated pending license renewal.",
    opening_time: "09:00",
    closing_time: "16:00",
    appointment_duration: 30,
    logo_url: "https://placehold.co/80x80/94A3B8/FFFFFF?text=VC",
    appointments_count: 0,
    products_count: 0,
    orders_count: 0,
    clients_count: 0,
    revenue: 0,
  },
];

const sortClinics = (clinics) => {
  return [...clinics].sort((a, b) => {
    if (a.status === b.status) return a.name.localeCompare(b.name);
    return a.status === "inactive" ? 1 : -1;
  });
};

export const addAdminClinic = async (data) => {
  const newClinic = {
    ...data,
    id: mockClinics.length ? Math.max(...mockClinics.map((c) => c.id)) + 1 : 1,
    created_at: new Date().toISOString().split("T")[0],
    status: "active",
    logo_url: `https://placehold.co/80x80/009689/FFFFFF?text=${encodeURIComponent((data.name || "VC").slice(0, 2))}`,
    appointments_count: 0,
    products_count: 0,
    orders_count: 0,
    clients_count: 0,
    revenue: 0,
  };
  mockClinics.push(newClinic);
  return sortClinics(mockClinics);
};

export const getAdminClinics = async () => {
  // const response = await apiClient.get("/admin/clinics");
  // return response.data.data;
  return sortClinics(mockClinics);
};

export const getAdminClinicById = async (id) => {
  // const response = await apiClient.get(`/admin/clinics/${id}`);
  // return response.data.data;
  const clinic = mockClinics.find((c) => c.id === Number(id));
  if (!clinic) throw new Error("Clinic not found");
  return clinic;
};

export const updateAdminClinic = async (id, data) => {
  // const response = await apiClient.put(`/admin/clinics/${id}`, data);
  // return response.data.data;
  const index = mockClinics.findIndex((c) => c.id === Number(id));
  if (index === -1) throw new Error("Clinic not found");
  mockClinics[index] = { ...mockClinics[index], ...data };
  return sortClinics(mockClinics);
};

export const toggleClinicStatus = async (id) => {
  // const response = await apiClient.patch(`/admin/clinics/${id}/status`);
  // return response.data.data;
  const clinic = mockClinics.find((c) => c.id === Number(id));
  if (!clinic) throw new Error("Clinic not found");
  clinic.status = clinic.status === "active" ? "inactive" : "active";
  return sortClinics(mockClinics);
};

export const getClinicActivity = async (id) => {
  // const response = await apiClient.get(`/admin/clinics/${id}/activity`);
  // return response.data.data;
  const clinic = mockClinics.find((c) => c.id === Number(id));
  if (!clinic) throw new Error("Clinic not found");
  return {
    appointments: clinic.appointments_count,
    products: clinic.products_count,
    orders: clinic.orders_count,
    clients: clinic.clients_count,
    revenue: clinic.revenue,
    recentAppointments: [
      { id: "APT-001", client: "John Doe", pet: "Bella", date: "2025-05-20", status: "Completed" },
      { id: "APT-002", client: "Jane Smith", pet: "Max", date: "2025-05-21", status: "Scheduled" },
    ],
    recentProducts: [
      { id: "PRD-001", name: "Dog Food Premium", price: 25000, stock: 12 },
      { id: "PRD-002", name: "Cat Litter", price: 15000, stock: 8 },
    ],
    recentOrders: [
      { id: "ORD-001", customer: "John Doe", amount: 45000, status: "Completed", date: "2025-05-19" },
      { id: "ORD-002", customer: "Alice Brown", amount: 28000, status: "Processing", date: "2025-05-22" },
    ],
  };
};
