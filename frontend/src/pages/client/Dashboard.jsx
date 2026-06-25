import { useEffect, useState } from "react";
import DashboardStats from "../../components/dashboard/client/DashboardStats";
import QuickActions from "../../components/dashboard/client/QuickActions";
import UpcomingAppointment from "../../components/dashboard/client/UpcomingAppointment";
import RecentAppointments from "../../components/dashboard/client/RecentAppointments";
import RecentNotifications from "../../components/dashboard/client/RecentNotifications";
import { getAppointments } from "../../api/appointmentApi";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    cancelled: 0
  });
  const [upcoming, setUpcoming] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        const data = await getAppointments();
        const appointmentsArray = Array.isArray(data) ? data : [];

        // 1. Calculate general counters
        setStats({
          total: appointmentsArray.length,
          pending: appointmentsArray.filter(a => a.status === "Pending").length,
          approved: appointmentsArray.filter(a => a.status === "Approved").length,
          cancelled: appointmentsArray.filter(a => a.status === "Cancelled").length,
        });

        // 2. 🟢 SECURE FRONTEND EXTRACTION: Isolate the soonest pending record
        const pendingAppointments = appointmentsArray
          .filter(a => a.status === "Pending")
          .sort((a, b) => new Date(a.appointmentDate) - new Date(b.appointmentDate));

        setUpcoming(pendingAppointments[0] || null);

      } catch (error) {
        console.error("Error loading dashboard metrics:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  return (
    <div className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 py-8 bg-slate-50">
        
        <DashboardStats 
          total={stats.total}
          pending={stats.pending}
          approved={stats.approved}
          cancelled={stats.cancelled}
        />
        
        <QuickActions />
        
        {/* 3. 🟢 Pass down the calculated single record directly to your layout */}
        <UpcomingAppointment 
          appointment={upcoming} 
          loading={loading} 
        />
        
        <RecentAppointments />
        <RecentNotifications />
      </div>
    </div>
  );
}