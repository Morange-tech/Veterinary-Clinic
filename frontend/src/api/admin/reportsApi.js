import { getAdminClinics } from "./clinicApi";

export const getClinicReports = async () => {
  const clinics = await getAdminClinics();
  return clinics.map((clinic) => ({
    id: clinic.id,
    name: clinic.name,
    manager: clinic.manager,
    city: clinic.city,
    status: clinic.status,
    createdAt: clinic.created_at,
    reportTypes: ["Activity Summary", "Financial Report", "Appointments Report", "Products Report"],
  }));
};

export const generateClinicReport = async (clinicId, reportType) => {
  const clinics = await getAdminClinics();
  const clinic = clinics.find((c) => c.id === Number(clinicId));
  if (!clinic) throw new Error("Clinic not found");

  return {
    clinicId: clinic.id,
    clinicName: clinic.name,
    reportType,
    generatedAt: new Date().toISOString(),
    fileName: `${clinic.name.replace(/\s+/g, "_")}_${reportType.replace(/\s+/g, "_")}.pdf`,
    downloadUrl: "#",
    content: {
      clinic,
      summary: `${reportType} for ${clinic.name} generated on ${new Date().toLocaleDateString()}`,
    },
  };
};
