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

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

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
    value: appointments.filter(
      a => a.status === "Pending"
    ).length,
    icon: Clock3,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Approved",
    value: appointments.filter(
      a => a.status === "Approved"
    ).length,
    icon: CheckCircle2,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    title: "Cancelled",
    value: appointments.filter(
      a => a.status === "Cancelled"
    ).length,
    icon: XCircle,
    color: "text-red-600",
    bg: "bg-red-50",
  },
];

useEffect(() => {
  loadNotifications();
}, []);

const loadNotifications = async () => {
  try {
    const data =
      await getNotifications();

    setNotifications(
      data.slice(0, 5)
    );
  } catch (error) {
    console.error(error);
  }
};


  useEffect(() => {
  const loadAppointments = async () => {
  try {
    setLoading(true);

    const data = await getAppointments();

    setAppointments(data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  loadAppointments();
}, []);

if (loading) {
  return (
    <div className="flex justify-center py-20">
      <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10">
        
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

        {/* UPCOMING APPOINTMENT */}
        <div className="mt-10">
          <UpcomingAppointment />
        </div>

        {/* NOTIFICATIONS */}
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
                key={item.id}
                className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-100"
              >
                <Bell
                  size={18}
                  className="text-emerald-600 shrink-0"
                />

                <div>
                  <p className="font-medium">
                    {item.title}
                  </p>

                  <p className="text-sm text-slate-600">
                    {item.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {notifications.length === 0 && (
            <p className="text-slate-500">
              No recent notifications.
            </p>
          )}
        </div>

        {/* HISTORY */}
        <div className="mt-10">
          <AppointmentTable appointments={appointments} />
        </div>
      </div>
    </div>
  );
}