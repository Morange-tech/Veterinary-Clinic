import { useState, useEffect } from "react";
import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";
import AppointmentFilters from "../../components/clinic/appointments/AppointmentFilters";
import AppointmentTable from "../../components/clinic/appointments/AppointmentTable";
import AppointmentDetailsModal from "../../components/clinic/appointments/AppointmentDetailsModal";
import { SkeletonList } from "../../components/ui/Skeleton";
import Pagination from "../../components/ui/Pagination";
import PageMeta from "../../components/seo/PageMeta";
import {
  getAppointments,
  approveAppointment,
  cancelAppointment,
  completeAppointment,
} from "../../api/clinic/appointmentApi";

export default function AppointmentsManagement() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    setPage(1);
  }, [search, status]);

  useEffect(() => {
    const loadAppointments = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getAppointments();
        setAppointments(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Failed to load appointments");
      } finally {
        setLoading(false);
      }
    };

    loadAppointments();
  }, []);

  const handleAction = (action) => async (id) => {
    try {
      setLoading(true);
      await action(id);
      const data = await getAppointments();
      setAppointments(Array.isArray(data) ? data : []);
      setSelectedAppointment(null);
    } catch (err) {
      setError(err.message || "Action failed");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = handleAction(approveAppointment);
  const handleCancel = handleAction(cancelAppointment);
  const handleComplete = handleAction(completeAppointment);

  const filtered = appointments.filter((a) => {
    const matchesSearch =
      !search ||
      (a.petName || "").toLowerCase().includes(search.toLowerCase()) ||
      (a.ownerName || "").toLowerCase().includes(search.toLowerCase());

    const matchesStatus = !status || a.status === status;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const paginatedAppointments = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <DashboardLayout>
      <PageMeta title="Appointments — Clinic" />
      <div className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Appointments</h1>
          <p className="text-slate-500 mt-1">Manage clinic appointments</p>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="space-y-6">
        <AppointmentFilters
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
        />

        {loading ? (
          <SkeletonList count={4} />
        ) : (
          <>
            <AppointmentTable
              appointments={paginatedAppointments}
              onView={setSelectedAppointment}
            />
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </div>

      <AppointmentDetailsModal
        appointment={selectedAppointment}
        onClose={() => setSelectedAppointment(null)}
        onApprove={handleApprove}
        onCancel={handleCancel}
        onComplete={handleComplete}
      />
    </DashboardLayout>
  );
}