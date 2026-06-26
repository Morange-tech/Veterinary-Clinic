import { getManagersWithClinics } from "./managersApi";

export const availablePrivileges = [
  { id: "view_reports", label: "View Reports", description: "Access financial and activity reports" },
  { id: "manage_products", label: "Manage Products", description: "Add, edit, and remove clinic products" },
  { id: "manage_orders", label: "Manage Orders", description: "View and process customer orders" },
  { id: "manage_appointments", label: "Manage Appointments", description: "Schedule and manage appointments" },
  { id: "manage_veterinarians", label: "Manage Veterinarians", description: "Add and manage veterinarians" },
  { id: "manage_clients", label: "Manage Clients", description: "Access and manage client records" },
];

export const getManagersForSettings = async () => {
  return getManagersWithClinics();
};

export const updateManagerPrivileges = async (managerId, privileges) => {
  const managers = await getManagersWithClinics();
  const manager = managers.find((m) => m.id === Number(managerId));
  if (!manager) throw new Error("Manager not found");
  manager.privileges = privileges;
  return manager;
};
