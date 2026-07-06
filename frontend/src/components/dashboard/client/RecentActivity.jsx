import { Link } from "react-router-dom";
import {
  CalendarDays,
  Package,
  ArrowRight,
  Stethoscope,
} from "lucide-react";
import { SkeletonList } from "../../ui/Skeleton";
import EmptyState from "../../ui/EmptyState";
import StatusBadge from "../../shop/StatusBadge";
import AppointmentStatusBadge from "../../clinic/appointments/AppointmentStatusBadge";

export default function RecentActivity({ appointments, orders, loading }) {
  const latestAppointments = (appointments || []).slice(0, 3);
  const latestOrders = (orders || []).slice(0, 3);

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-xl text-emerald-600">
              <CalendarDays size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Latest Appointments</h2>
          </div>
          <Link
            to="/appointments"
            className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <SkeletonList count={3} />
        ) : latestAppointments.length === 0 ? (
          <EmptyState
            type="appointment"
            compact
            title="No appointments yet"
            description="Book your first appointment to get started."
            primaryAction={{
              label: "Book appointment",
              to: "/appointments/book",
            }}
          />
        ) : (
          <div className="space-y-4">
            {latestAppointments.map((appt) => (
              <div
                key={appt.id}
                className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition"
              >
                <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
                  <Stethoscope size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 line-clamp-1">
                    {appt.appointmentDate || "—"}
                  </p>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {appt.petType || appt.pet_type || "Pet"}{" "}
                    {appt.breed ? `(${appt.breed})` : ""}
                  </p>
                </div>
                <AppointmentStatusBadge status={appt.status} />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-xl text-amber-600">
              <Package size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Latest Orders</h2>
          </div>
          <Link
            to="/orders"
            className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <SkeletonList count={3} />
        ) : latestOrders.length === 0 ? (
          <EmptyState
            type="order"
            compact
            title="No orders yet"
            description="Your recent orders will appear here."
            primaryAction={{
              label: "Shop now",
              to: "/shop",
            }}
          />
        ) : (
          <div className="space-y-4">
            {latestOrders.map((order) => (
              <Link
                key={order.id}
                to={`/orders/${order.id}`}
                className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition"
              >
                <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
                  <Package size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 line-clamp-1">
                    Order #{order.id}
                  </p>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {order.items_count ?? order.items?.length ?? 0}{" "}
                    {order.items_count === 1 || order.items?.length === 1 ? "item" : "items"}
                    {" "}· FCFA {Number(order.total || 0).toLocaleString()}
                  </p>
                </div>
                <StatusBadge status={order.status} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
