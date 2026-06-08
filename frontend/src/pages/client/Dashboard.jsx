import DashboardStats from "../../components/dashboard/client/DashboardStats";
import QuickActions from "../../components/dashboard/client/QuickActions";
import UpcomingAppointment from "../../components/dashboard/client/UpcomingAppointment";
import RecentAppointments from "../../components/dashboard/client/RecentAppointments";
import RecentNotifications from "../../components/dashboard/client/RecentNotifications";

export default function Dashboard() {
  return (
    <div className="bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 py-8 bg-slate-50">
      <DashboardStats />
      <QuickActions />
      <UpcomingAppointment />
      <RecentAppointments />
      <RecentNotifications />
    </div>
    </div>
  );
}