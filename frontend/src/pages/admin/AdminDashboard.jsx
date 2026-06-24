import { Building2, Users, Calendar, ShoppingCart } from "lucide-react";

import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";
import StatCard from "../../components/dashboard/admin/StatCard";
import AppointmentsChart from "../../components/dashboard/admin/AppointmentsChart";
import RecentAppointmentsTable from "../../components/dashboard/admin/RecentAppointmentsTable";
import AppointmentsByCenter from "../../components/dashboard/admin/AppointmentsByCenter";
import RecentOrders from "../../components/dashboard/admin/RecentOrders";
import QuickActions from "../../components/dashboard/admin/QuickActions";
import DateRangePicker from "../../components/dashboard/admin/DateRangePicker";

export default function AdminDashboard() {
  return (
    <DashboardLayout>
      {/* Conteneur principal sécurisé pour le responsive mobile */}
      <div className="w-full overflow-x-hidden px-1 sm:px-2">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">System Overview</h1>
            <p className="text-gray-500 text-sm">Welcome back, Admin! Here's what's happening in the system.</p>
          </div>
          <div className="self-start sm:self-auto">
            <DateRangePicker />
          </div>
        </div>

        {/* Stat Cards — 6 columns responsive */}
        <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
          <StatCard
            icon={Building2}
            title="Veterinary Centers"
            value="12"
            subtitle="Total Centers"
            trend="up"
            trendValue="↑ 2 new this month"
            bgColor="teal"
          />
          <StatCard
            icon={Users}
            title="Managers"
            value="18"
            subtitle="Total Managers"
            trend="up"
            trendValue="↑ 3 new this month"
            bgColor="blue"
          />
          <StatCard
            icon={Users}
            title="Users"
            value="1,248"
            subtitle="Total Users"
            trend="up"
            trendValue="↑ 124 this month"
            bgColor="amber"
          />
          <StatCard
            icon={Calendar}
            title="Appointments"
            value="856"
            subtitle="Total Appointments"
            trend="up"
            trendValue="↑ 15% this month"
            bgColor="purple"
          />
          <StatCard
            icon={ShoppingCart}
            title="Orders"
            value="623"
            subtitle="Total Orders"
            trend="up"
            trendValue="↑ 18% this month"
            bgColor="pink"
          />
          <StatCard
            icon={ShoppingCart}
            title="Revenue"
            value="4,250,000"
            subtitle="FCFA"
            trend="up"
            trendValue="↑ 22% this month"
            bgColor="emerald"
          />
        </div>

        {/* Charts Row: Line Chart + Appointments Table */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="w-full overflow-hidden">
            <AppointmentsChart />
          </div>
          <div className="w-full overflow-hidden">
            <RecentAppointmentsTable />
          </div>
        </div>

        {/* Bottom Row: Pie Chart + Orders Table */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="w-full overflow-hidden">
            <AppointmentsByCenter />
          </div>
          <div className="w-full overflow-hidden">
            <RecentOrders />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <QuickActions />
        </div>
      </div>
    </DashboardLayout>
  );
}
