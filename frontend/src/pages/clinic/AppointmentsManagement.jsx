import { useState, useEffect } from "react";
import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";
import AppointmentFilters from "../../components/clinic/appointments/AppointmentFilters";
import AppointmentTable from "../../components/clinic/appointments/AppointmentTable";
import AppointmentDetailsModal from "../../components/clinic/appointments/AppointmentDetailsModal";
import { getAppointments, approveAppointment, cancelAppointment, completeAppointment } from "../../api/clinic/appointmentApi";

export default function AppointmentsManagement() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
 // const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
    // MOCK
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

/* useEffect(() => {
  loadAppointments();
}, []);

const loadAppointments =
async () => {
  try {
    const data =
      await getAppointments();

    setAppointments(data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
}; */

  const handleApprove =
    async (id) => {
    await approveAppointment(id);

    loadAppointments();

    setSelectedAppointment(null);
    };

    const handleCancel =
    async (id) => {
    await cancelAppointment(id);

    loadAppointments();

    setSelectedAppointment(null);
    };

    const handleComplete =
    async (id) => {
    await completeAppointment(id);

    loadAppointments();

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
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Appointments
        </h1>

        <p className="text-slate-500">
          Manage clinic appointments
        </p>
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