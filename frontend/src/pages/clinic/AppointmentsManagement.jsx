import { useState } from "react";
import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";
import AppointmentFilters from "../../components/clinic/appointments/AppointmentFilters";
import AppointmentTable from "../../components/clinic/appointments/AppointmentTable";
import AppointmentDetailsModal from "../../components/clinic/appointments/AppointmentDetailsModal";
// import { getAppointments, approveAppointment, cancelAppointment, completeAppointment } from "../../api/clinic/appointmentApi";

export default function AppointmentsManagement() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // MOCK data
  const appointments = [
    {
      id: 1,
      petName: "Max",
      ownerName: "John Doe",
      date: "2026-06-20",
      time: "09:00",
      status: "APPROVED",
      reason: "Vaccination",
    },
    {
      id: 2,
      petName: "Bella",
      ownerName: "Sarah",
      date: "2026-06-21",
      time: "11:00",
      status: "PENDING",
      reason: "Checkup",
    },
  ];

  const handleApprove = async (id) => {
    console.log("Approve appointment", id);
    setSelectedAppointment(null);
  };

  const handleCancel = async (id) => {
    console.log("Cancel appointment", id);
    setSelectedAppointment(null);
  };

  const handleComplete = async (id) => {
    console.log("Complete appointment", id);
    setSelectedAppointment(null);
  };

  const filtered =
    appointments.filter((a) => {
      const matchesSearch =
        a.petName
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        a.ownerName
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesStatus =
        !status ||
        a.status === status;

      return (
        matchesSearch &&
        matchesStatus
      );
    });

  return (
    <DashboardLayout>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Appointments</h1>
          <p className="text-slate-500 mt-1">Manage clinic appointments</p>
        </div>

        <button className="self-start flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-medium shadow-sm shadow-emerald-200 active:scale-[0.98] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2">
          <span>+</span>
          New Appointment
        </button>
      </div>

      <div className="space-y-6">
        <AppointmentFilters
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
        />

        <AppointmentTable
          appointments={filtered}
          onView={
            setSelectedAppointment
          }
        />
      </div>

      <AppointmentDetailsModal
        appointment={
          selectedAppointment
        }
        onClose={() =>
          setSelectedAppointment(
            null
          )
        }
        onApprove={handleApprove}
        onCancel={handleCancel}
        onComplete={handleComplete}
      />
    </DashboardLayout>
  );
}