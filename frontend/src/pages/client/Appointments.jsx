import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
  Bell,
  Plus,
} from "lucide-react";

import { Link } from "react-router-dom";
import AppointmentStats from "../../components/appointments/AppointmentStats";
import AppointmentTable from "../../components/appointments/AppointmentTable";
import UpcomingAppointment from "../../components/dashboard/client/UpcomingAppointment";
import { useState, useEffect } from "react";

import { getAppointments } from "../../api/appointmentApi";
import { getNotifications } from "../../api/notificationApi";
import EmptyState from "../../components/ui/EmptyState";
import { Skeleton, SkeletonPage, SkeletonList } from "../../components/ui/Skeleton";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import Pagination from "../../components/ui/Pagination";
import PageMeta from "../../components/seo/PageMeta";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [upcoming, setUpcoming] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const totalPages = Math.ceil(appointments.length / pageSize) || 1;
  const paginatedAppointments = appointments.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    const loadAllDashboardData = async () => {
      try {
        setLoading(true);

        // Fetch datasets in parallel to maximize response performance
        const [appointmentsData, notificationsData] = await Promise.all([
          getAppointments(),
          getNotifications()
        ]);

        const cleanAppointments = Array.isArray(appointmentsData) ? appointmentsData : [];
        const cleanNotifications = Array.isArray(notificationsData) ? notificationsData : [];

        setAppointments(cleanAppointments);
        setNotifications(cleanNotifications.slice(0, 5));

        // 🟢 FIXED UPCOMING COMPUTATION: Extracts the single closest pending record directly
        const pendingAppointments = cleanAppointments
          .filter(a => a.status === "Pending")
          .sort((a, b) => new Date(a.appointmentDate || a.appointment_date) - new Date(b.appointmentDate || b.appointment_date));

        setUpcoming(pendingAppointments[0] || null);

      } catch (error) {
        console.error("Error fetching appointments page data:", error);
        setAppointments([]);
        setNotifications([]);
        setUpcoming(null);
      } finally {
        setLoading(false);
      }
    };

    loadAllDashboardData();
  }, []);

  // Dynamic calculations for status card layers
  const stats = [
    {
      title: "Total",
      value: appointments.length,
      icon: CalendarDays,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
    },
    {
      title: "Pending",
      value: appointments.filter(a => a.status === "Pending").length,
      icon: Clock3,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "Approved",
      value: appointments.filter(a => a.status === "Approved").length,
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Cancelled",
      value: appointments.filter(a => a.status === "Cancelled").length,
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  if (loading) {
    return (
      <SkeletonPage statCount={4}>
        <div className="space-y-6">
          <Skeleton className="h-48 rounded-3xl" />
          <SkeletonList count={4} />
        </div>
      </SkeletonPage>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageMeta title="My Appointments" description="Manage and track your veterinary appointments." />
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <Breadcrumbs items={[{ label: "Appointments" }]} />

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
              My Appointments
            </h1>
            <p className="text-slate-500 mt-2">
              Manage and track all your veterinary appointments.
            </p>
          </div>

          <Link
            to="/appointments/book"
            className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-xl font-medium transition"
          >
            <Plus size={18} />
            Book Appointment
          </Link>
        </div>

        {/* STATS */}
        <AppointmentStats stats={stats} />

        {/* UPCOMING APPOINTMENT CARD */}
        <div className="mt-10">
          {/* 🟢 Injects the extracted upcoming object and syncs loading states downstream */}
          <UpcomingAppointment 
            appointment={upcoming} 
            loading={loading} 
          />
        </div>

        {/* NOTIFICATIONS CONTAINER */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 mt-10">
          <div className="flex items-center gap-2 mb-5">
            <Bell className="text-emerald-500" />
            <h2 className="text-xl font-semibold">
              Recent Notifications
            </h2>
          </div>

          <div className="space-y-3">
            {notifications.map((item) => (
              <div
                key={`notification-row-${item.id}`}
                className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-100"
              >
                <Bell size={18} className="text-emerald-600 shrink-0" />
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-slate-600">{item.message}</p>
                </div>
              </div>
            ))}
          </div>
          {notifications.length === 0 && (
            <EmptyState
              type="notification"
              compact
              title="No recent notifications"
              description="We'll notify you when your appointments are approved or updated."
            />
          )}
        </div>

        {/* HISTORY TABLE */}
        <div className="mt-10">
          <AppointmentTable appointments={paginatedAppointments} />
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>

      </div>
    </div>
  );
}
