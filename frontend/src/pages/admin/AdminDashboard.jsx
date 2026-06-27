import { Building2, Users, Calendar, DollarSign, Package } from "lucide-react";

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
      <div className="w-full overflow-x-hidden space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">System Overview</h1>
            <p className="text-slate-500 text-sm mt-0.5">Welcome back, Admin! Here's what's happening in the system.</p>
          </div>
          <div className="self-start sm:self-auto shrink-0">
            <DateRangePicker />
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
          <StatCard
            icon={Building2}
            title="Vet Centers"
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
            subtitle="This Month"
            trend="up"
            trendValue="↑ 15% vs last"
            bgColor="purple"
          />
          <StatCard
            icon={Package}
            title="Orders"
            value="623"
            subtitle="Total Orders"
            trend="up"
            trendValue="↑ 18% vs last"
            bgColor="pink"
          />
          <StatCard
            icon={DollarSign}
            title="Revenue"
            value="4.25M"
            subtitle="FCFA this month"
            trend="up"
            trendValue="↑ 22% vs last"
            bgColor="emerald"
          />
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-base font-bold text-slate-900 tracking-tight mb-3">Quick Actions</h2>
          <QuickActions />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
          <div className="lg:col-span-3 w-full overflow-hidden">
            <AppointmentsChart />
          </div>
          <div className="lg:col-span-2 w-full overflow-hidden">
            <AppointmentsByCenter />
          </div>
        </div>

        {/* Tables — stacked full width */}
        <div className="flex flex-col gap-6">
          <RecentAppointmentsTable />
          <RecentOrders />
        </div>
      </div>
    </DashboardLayout>
  );
}
