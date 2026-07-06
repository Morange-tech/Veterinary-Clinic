import { useEffect, useState } from "react";
import { useAuth } from "../../auth/useAuth";
import { getAppointments } from "../../api/appointmentApi";
import { getPets } from "../../api/petApi";
import { getOrders } from "../../api/orderApi";
import { getNotifications } from "../../api/notificationApi";
import SummaryCards from "../../components/dashboard/client/SummaryCards";
import QuickActions from "../../components/dashboard/client/QuickActions";
import RecentActivity from "../../components/dashboard/client/RecentActivity";

export default function Dashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [pets, setPets] = useState([]);
  const [orders, setOrders] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [upcoming, setUpcoming] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const loadDashboardData = async () => {
      try {
        setLoading(true);
        const [appointmentsData, petsData, ordersData, notificationsData] = await Promise.all([
          getAppointments().catch(() => []),
          getPets().catch(() => []),
          getOrders().catch(() => []),
          getNotifications().catch(() => []),
        ]);

        const appointmentsArray = Array.isArray(appointmentsData) ? appointmentsData : [];
        const pendingAppointments = appointmentsArray
          .filter((a) => a.status === "Pending")
          .sort((a, b) => new Date(a.appointmentDate) - new Date(b.appointmentDate));

        if (!cancelled) {
          setAppointments(appointmentsArray);
          setPets(Array.isArray(petsData) ? petsData : []);
          setOrders(Array.isArray(ordersData) ? ordersData : []);
          setNotifications(Array.isArray(notificationsData) ? notificationsData : []);
          setUpcoming(pendingAppointments[0] || null);
        }
      } catch (error) {
        console.error("Error loading dashboard data:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadDashboardData();
    return () => {
      cancelled = true;
    };
  }, []);

  const pendingOrders = orders.filter((o) =>
    ["pending", "processing", "shipped"].includes((o.status || "").toLowerCase())
  );

  const unreadNotifications = notifications.filter((n) => !n.read).length;

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900">
            Welcome back{user?.fullName ? `, ${user.fullName}` : ""}
          </h1>
          <p className="text-slate-500 mt-2">
            Here's everything you need to know today.
          </p>
        </div>

        <SummaryCards
          upcomingAppointment={upcoming}
          petsCount={pets.length}
          pendingOrdersCount={pendingOrders.length}
          unreadNotificationsCount={unreadNotifications}
          loading={loading}
        />

        <QuickActions />

        <RecentActivity
          appointments={appointments}
          orders={orders}
          loading={loading}
        />
      </div>
    </div>
  );
}