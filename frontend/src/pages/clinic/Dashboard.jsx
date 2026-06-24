import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Package,
  ShoppingCart,
  AlertCircle,
  RefreshCw,
  TrendingUp,
} from "lucide-react";

import StatsCard from "../../components/dashboard/clinic/StatsCard";
import RecentAppointments from "../../components/dashboard/clinic/RecentAppointments";
import LowStockProducts from "../../components/dashboard/clinic/LowStockProducts";
import RecentOrders from "../../components/dashboard/clinic/RecentOrders";
import RecentReviews from "../../components/dashboard/clinic/RecentReviews";
import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";
import SkeletonLoader from "../../components/dashboard/clinic/SkeletonLoader";
import { Await } from "react-router-dom";
import { getDashboardStats } from "../../api/clinic/dashboardApi";

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError(null);

      // Simulated API call
      await new Promise((resolve) => setTimeout(resolve, 800));

      const data = 
      /* Await getDashboardStats  */
      { 
        todayAppointments: 12,
        pendingAppointments: 4,
        productCount: 35,
        monthlyRevenue: 125000,

        recentAppointments: [
          {
            id: 1,
            petName: "Max",
            ownerName: "John Doe",
            status: "APPROVED",
          },
          {
            id: 2,
            petName: "Bella",
            ownerName: "Sarah",
            status: "PENDING",
          },
        ],

        lowStockProducts: [
          {
            id: 1,
            name: "Dog Vaccine",
            stock: 2,
          },
          {
            id: 2,
            name: "Cat Vitamins",
            stock: 4,
          },
        ],

        recentOrders: [
          {
            id: 1,
            orderNumber: "ORD-001",
            total: 25000,
            date: "Today",
          },
          {
            id: 2,
            orderNumber: "ORD-002",
            total: 12000,
            date: "Yesterday",
          },
        ],

        recentReviews: [
          {
            id: 1,
            rating: 5,
            comment: "Excellent service",
            author: "John Doe",
          },
          {
            id: 2,
            rating: 4,
            comment: "Friendly staff",
            author: "Sarah",
          },
        ],
      };

      setDashboard(data);
    } catch (err) {
      console.error(err);
      setError(err?.message || "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadDashboard();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <SkeletonLoader />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout className="bg-green-100">
      {/* PAGE HEADER WITH BREADCRUMB */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
          </div>
          <p className="text-gray-500">Veterinary Clinic Overview & Management</p>
          <p className="text-sm text-gray-400 mt-1">Last updated: Just now</p>
        </div>

        {/* Refresh Button */}
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-all duration-300 font-medium disabled:opacity-50"
        >
          <RefreshCw size={18} className={refreshing ? "animate-spin" : ""} />
          {refreshing ? "Updating..." : "Refresh"}
        </button>
      </div>

      {/* ERROR STATE */}
      {error && (
        <div className="mb-8 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 animate-in fade-in slide-in-from-top">
          <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="font-semibold text-red-900">Error Loading Dashboard</h3>
            <p className="text-red-700 text-sm mt-1">{error}</p>
            <button
              onClick={handleRefresh}
              className="mt-3 text-sm font-medium text-red-600 hover:text-red-700 underline"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* STATS CARDS GRID */}
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "0ms" }}>
          <StatsCard
            title="Today's Appointments"
            value={dashboard?.todayAppointments ?? 0}
            icon={CalendarDays}
            color="text-emerald-600"
          />
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "100ms" }}>
          <StatsCard
            title="Pending"
            value={dashboard?.pendingAppointments ?? 0}
            icon={Clock}
            color="text-blue-600"
          />
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "200ms" }}>
          <StatsCard
            title="Products"
            value={dashboard?.productCount ?? 0}
            icon={Package}
            color="text-orange-600"
          />
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "300ms" }}>
          <StatsCard
            title="Monthly Revenue"
            value={`FCFA ${(dashboard?.monthlyRevenue ?? 0).toLocaleString()}`}
            icon={ShoppingCart}
            color="text-green-600"
          />
        </div>
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="space-y-8">
        {/* RECENT APPOINTMENTS - FULL WIDTH */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "400ms" }}>
          <RecentAppointments
            appointments={dashboard?.recentAppointments ?? []}
          />
        </div>

        {/* TWO COLUMN GRID - LOW STOCK + ORDERS */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "500ms" }}>
            <LowStockProducts
              products={dashboard?.lowStockProducts ?? []}
            />
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "600ms" }}>
            <RecentOrders
              orders={dashboard?.recentOrders ?? []}
            />
          </div>
        </div>

        {/* REVIEWS - FULL WIDTH */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "700ms" }}>
          <RecentReviews
            reviews={dashboard?.recentReviews ?? []}
          />
        </div>
      </div>

      {/* QUICK ACTIONS SECTION */}
      <div className="mt-6 p-3 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-200/50">
        <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: "Schedule Appointment", href: "#" },
            { label: "Add Product", href: "#" },
            { label: "View Reports", href: "#" },
            { label: "Manage Staff", href: "#" },
          ].map((action) => (
            <a
              key={action.label}
              href={action.href}
              className="px-4 py-3 rounded-xl bg-white hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 font-medium text-sm text-gray-700 transition-all duration-300 hover:shadow-md"
            >
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}