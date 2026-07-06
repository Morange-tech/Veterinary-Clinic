import { Link } from "react-router-dom";
import {
  CalendarDays,
  PawPrint,
  Package,
  Bell,
  ArrowRight,
  Clock,
  Stethoscope,
} from "lucide-react";
import { SkeletonCard } from "../../ui/Skeleton";

export default function SummaryCards({
  upcomingAppointment,
  petsCount,
  pendingOrdersCount,
  unreadNotificationsCount,
  loading,
}) {
  if (loading) {
    return (
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} lines={2} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
      <UpcomingCard appointment={upcomingAppointment} />
      <SummaryTile
        to="/pets"
        icon={PawPrint}
        label="My Pets"
        value={petsCount}
        subtext={petsCount === 1 ? "1 registered pet" : `${petsCount} registered pets`}
        color="bg-blue-500"
      />
      <SummaryTile
        to="/orders"
        icon={Package}
        label="Pending Orders"
        value={pendingOrdersCount}
        subtext={pendingOrdersCount === 0 ? "No active orders" : "Awaiting delivery"}
        color="bg-amber-500"
      />
      <SummaryTile
        to="/notifications"
        icon={Bell}
        label="Notifications"
        value={unreadNotificationsCount}
        subtext={unreadNotificationsCount === 0 ? "All caught up" : "Unread notifications"}
        color="bg-purple-500"
      />
    </div>
  );
}

function UpcomingCard({ appointment }) {
  if (!appointment) {
    return (
      <Link
        to="/appointments/book"
        className="group bg-white rounded-3xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-all duration-200"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-600">
              <CalendarDays size={22} />
            </div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
              Upcoming Appointment
            </p>
          </div>
          <ArrowRight
            size={18}
            className="text-slate-300 group-hover:text-emerald-600 transition"
          />
        </div>
        <div className="mt-4">
          <p className="text-slate-900 font-bold text-lg">No upcoming appointment</p>
          <p className="text-slate-500 text-sm mt-1">
            Book your next visit in one click.
          </p>
        </div>
      </Link>
    );
  }

  const cleanPeriod =
    appointment.preferred_period || appointment.PrefferedPeriod || "Scheduled";
  const date = appointment.appointmentDate || "—";
  const service = Array.isArray(appointment.services)
    ? appointment.services[0]
    : appointment.service || "General Consultation";

  return (
    <Link
      to="/appointments"
      className="group bg-white rounded-3xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-600">
            <CalendarDays size={22} />
          </div>
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
            Upcoming Appointment
          </p>
        </div>
        <ArrowRight
          size={18}
          className="text-slate-300 group-hover:text-emerald-600 transition"
        />
      </div>
      <div className="mt-4 space-y-2">
        <p className="text-slate-900 font-bold text-lg line-clamp-1">
          {date} <span className="text-slate-400 font-normal">·</span>{" "}
          <span className="capitalize">{cleanPeriod}</span>
        </p>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Clock size={14} />
          <span className="line-clamp-1">{service}</span>
        </div>
      </div>
    </Link>
  );
}

function SummaryTile({ to, icon, label, value, subtext, color }) {
  const Icon = icon;
  return (
    <Link
      to={to}
      className="group bg-white rounded-3xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-start justify-between">
        <div className={`p-2.5 ${color} rounded-xl text-white shadow-sm`}>
          <Icon size={22} />
        </div>
        <ArrowRight
          size={18}
          className="text-slate-300 group-hover:text-slate-500 transition"
        />
      </div>
      <div className="mt-4">
        <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
          {label}
        </p>
        <p className="text-3xl font-black text-slate-900 mt-1">{value}</p>
        <p className="text-sm text-slate-500 mt-1">{subtext}</p>
      </div>
    </Link>
  );
}
