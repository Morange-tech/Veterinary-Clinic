import { getAdminClinics } from "./clinicApi";

const mockManagers = [
  {
    id: 1,
    name: "Dr. Acha Leontine",
    email: "bonanjo@vetcare.cm",
    phone: "+237 677 123 456",
    role: "Manager",
    clinic: "VetCare Bonanjo",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    lastOnline: "2026-06-26T18:30:00",
    privileges: ["view_reports", "manage_products", "manage_orders"],
  },
  {
    id: 2,
    name: "Dr. Jean-Paul Nkeng",
    email: "yaounde@vetcare.cm",
    phone: "+237 699 234 567",
    role: "Manager",
    clinic: "VetCare Yaoundé",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    lastOnline: "2026-06-26T14:15:00",
    privileges: ["view_reports", "manage_appointments"],
  },
  {
    id: 3,
    name: "Dr. Fatou Mbah",
    email: "bonaberi@vetcare.cm",
    phone: "+237 666 345 678",
    role: "Manager",
    clinic: "VetCare Bonabert",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    lastOnline: "2026-06-25T09:45:00",
    privileges: ["manage_products", "manage_orders", "manage_veterinarians"],
  },
  {
    id: 4,
    name: "Dr. Emile Kuate",
    email: "bafoussam@vetcare.cm",
    phone: "+237 677 456 789",
    role: "Manager",
    clinic: "VetCare Bafoussam",
    avatar: "https://randomuser.me/api/portraits/men/85.jpg",
    lastOnline: "2026-06-26T20:05:00",
    privileges: ["view_reports"],
  },
  {
    id: 5,
    name: "Dr. Mercy Tata",
    email: "limbe@vetcare.cm",
    phone: "+237 699 567 890",
    role: "Manager",
    clinic: "VetCare Limbe",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    lastOnline: "2026-06-26T12:20:00",
    privileges: ["manage_products", "manage_orders", "manage_appointments", "view_reports"],
  },
  {
    id: 6,
    name: "Dr. Blessing Ndi",
    email: "bamenda@vetcare.cm",
    phone: "+237 666 678 901",
    role: "Manager",
    clinic: "VetCare Bamenda",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    lastOnline: "2026-06-24T16:50:00",
    privileges: ["manage_orders"],
  },
];

export const getManagers = async () => {
  return mockManagers;
};

export const getManagerById = async (id) => {
  const manager = mockManagers.find((m) => m.id === Number(id));
  if (!manager) throw new Error("Manager not found");
  return manager;
};

export const updateManagerPrivileges = async (id, privileges) => {
  const manager = mockManagers.find((m) => m.id === Number(id));
  if (!manager) throw new Error("Manager not found");
  manager.privileges = privileges;
  return manager;
};

export const getManagersWithClinics = async () => {
  const clinics = await getAdminClinics();
  return mockManagers.map((manager) => {
    const clinic = clinics.find((c) => c.name === manager.clinic);
    return {
      ...manager,
      clinicId: clinic?.id || null,
      clinicStatus: clinic?.status || "unknown",
    };
  });
};
