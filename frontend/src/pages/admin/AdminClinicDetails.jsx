import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  User,
  Phone,
  Mail,
  Clock,
  Calendar,
  Package,
  ShoppingCart,
  Users,
  CreditCard,
  FileText,
  Stethoscope,
  PawPrint,
  Activity,
  TrendingUp,
} from "lucide-react";

import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";
import AgGridPanel from "../../components/admin/clinics/AgGridPanel";
import { getAdminClinicById, getClinicActivity } from "../../api/admin/clinicApi";

function InfoRow({ icon, label, value }) {
  const Icon = icon;
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/70 border border-slate-100 hover:bg-slate-100/50 transition-colors">
      <div className="p-2 rounded-lg bg-teal-100 text-teal-700 shrink-0">
        <Icon size={18} strokeWidth={2} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{label}</p>
        <p className="text-sm font-semibold text-slate-900 break-words">{value}</p>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  const colorMap = {
    teal: "bg-teal-100 text-teal-700",
    blue: "bg-blue-100 text-blue-700",
    amber: "bg-amber-100 text-amber-700",
    purple: "bg-purple-100 text-purple-700",
    emerald: "bg-emerald-100 text-emerald-700",
  };
  const Icon = icon;

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colorMap[color] || colorMap.teal}`}>
        <Icon size={24} strokeWidth={2} />
      </div>
      <div>
        <p className="text-xs text-slate-500 font-medium">{label}</p>
        <p className="text-xl font-bold text-slate-900 tracking-tight">{value}</p>
      </div>
    </div>
  );
}

function SectionCard({ title, children, className = "" }) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden ${className}`}>
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">{title}</h3>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <div className="flex-shrink-0 w-64 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 hover:shadow-md transition-all duration-300">
      <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center mb-3">
        <Package size={24} strokeWidth={2} />
      </div>
      <h4 className="font-semibold text-slate-900 text-sm mb-1 truncate">{product.name}</h4>
      <p className="text-xs text-slate-500 mb-3">{product.stock} in stock</p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-teal-700">{product.price.toLocaleString("en-US")} FCFA</span>
        <button className="text-xs font-medium text-teal-600 hover:text-teal-700 px-2 py-1 rounded-lg hover:bg-teal-50 transition-colors">
          View
        </button>
      </div>
    </div>
  );
}

export default function AdminClinicDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [clinic, setClinic] = useState(null);
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [clinicData, activityData] = await Promise.all([
          getAdminClinicById(id),
          getClinicActivity(id),
        ]);
        setClinic(clinicData);
        setActivity(activityData);
      } catch (err) {
        setError(err.message || "Failed to load clinic details");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex items-center gap-3 text-slate-500">
            <div className="w-5 h-5 border-2 border-slate-300 border-t-teal-600 rounded-full animate-spin" />
            <span className="text-sm font-medium">Loading clinic details...</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !clinic) {
    return (
      <DashboardLayout>
        <div className="rounded-xl bg-red-50 border border-red-100 p-5 text-sm text-red-700">
          {error || "Clinic not found"}
        </div>
      </DashboardLayout>
    );
  }

  const formatCurrency = (amount) => `${amount.toLocaleString("en-US")} FCFA`;
  const formattedDate = new Date(clinic.created_at + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const marqueeProducts = [...activity.recentProducts, ...activity.recentProducts, ...activity.recentProducts];

  return (
    <DashboardLayout>
      <div className="w-full overflow-x-hidden">
        {/* Back Button */}
        <button
          onClick={() => navigate("/admin/clinics")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-teal-600 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg px-2 py-1"
        >
          <ArrowLeft size={16} strokeWidth={2} />
          Back to Clinics
        </button>

        {/* Main 2-column layout like the reference image */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left / Center content */}
          <div className="xl:col-span-2 space-y-6">
            {/* Full-width clinic information panel */}
            <SectionCard title="Clinic Information" className="!rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoRow icon={User} label="Manager" value={clinic.manager} />
                <InfoRow icon={Phone} label="Contact" value={clinic.contact} />
                <InfoRow icon={Mail} label="Email" value={clinic.email} />
                <InfoRow icon={Clock} label="Business Hours" value={`${clinic.opening_time} – ${clinic.closing_time}`} />
                <InfoRow icon={Calendar} label="Created On" value={formattedDate} />
                <InfoRow icon={MapPin} label="Location" value={`${clinic.address}, ${clinic.city}`} />
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-teal-100 text-teal-700 shrink-0">
                    <FileText size={18} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">About</p>
                    <p className="text-sm text-slate-700 leading-relaxed">{clinic.description}</p>
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* Activity stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon={Calendar} label="Appointments" value={activity.appointments} color="teal" />
              <StatCard icon={Package} label="Products" value={activity.products} color="blue" />
              <StatCard icon={ShoppingCart} label="Orders" value={activity.orders} color="amber" />
              <StatCard icon={Users} label="Clients" value={activity.clients} color="purple" />
            </div>

            {/* Appointments Table */}
            <SectionCard title="Appointments" className="!rounded-2xl">
              <AgGridPanel
                height={300}
                rowData={activity.recentAppointments}
                columnDefs={[
                  { field: "id", headerName: "ID", flex: 0.7, minWidth: 80, cellClass: "font-semibold text-slate-900" },
                  { field: "client", headerName: "Client", flex: 1.2, minWidth: 140, cellClass: "text-slate-700" },
                  { field: "pet", headerName: "Pet", flex: 1, minWidth: 100, cellClass: "text-slate-600" },
                  { field: "date", headerName: "Date", flex: 1, minWidth: 110, cellClass: "text-slate-600" },
                  {
                    field: "status",
                    headerName: "Status",
                    flex: 0.8,
                    minWidth: 100,
                    cellRenderer: ({ value }) => (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                        {value}
                      </span>
                    ),
                  },
                ]}
              />
            </SectionCard>

            {/* Recent Products & Orders - professional cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SectionCard title="Recent Products" className="!rounded-2xl">
                <AgGridPanel
                  height={260}
                  rowData={activity.recentProducts}
                  columnDefs={[
                    { field: "name", headerName: "Product", flex: 1.5, minWidth: 140, cellClass: "font-semibold text-slate-900" },
                    { field: "stock", headerName: "Stock", flex: 0.8, minWidth: 80, cellClass: "text-slate-600" },
                    {
                      field: "price",
                      headerName: "Price",
                      flex: 1,
                      minWidth: 110,
                      valueFormatter: (params) => `${params.value.toLocaleString("en-US")} FCFA`,
                      cellClass: "font-semibold text-teal-700",
                    },
                  ]}
                />
              </SectionCard>

              <SectionCard title="Recent Orders" className="!rounded-2xl">
                <AgGridPanel
                  height={260}
                  rowData={activity.recentOrders}
                  columnDefs={[
                    { field: "customer", headerName: "Customer", flex: 1.2, minWidth: 120, cellClass: "font-semibold text-slate-900" },
                    { field: "date", headerName: "Date", flex: 1, minWidth: 100, cellClass: "text-slate-600" },
                    {
                      field: "amount",
                      headerName: "Amount",
                      flex: 1,
                      minWidth: 110,
                      valueFormatter: (params) => `${params.value.toLocaleString("en-US")} FCFA`,
                      cellClass: "font-semibold text-slate-900",
                    },
                    {
                      field: "status",
                      headerName: "Status",
                      flex: 0.8,
                      minWidth: 90,
                      cellRenderer: ({ value }) => (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                          {value}
                        </span>
                      ),
                    },
                  ]}
                />
              </SectionCard>
            </div>
          </div>

          {/* Right profile panel like the reference image */}
          <div className="xl:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="h-24 bg-gradient-to-r from-teal-600 to-emerald-500" />
              <div className="px-5 pb-5 -mt-12">
                <img
                  src={clinic.logo_url}
                  alt={clinic.name}
                  className="w-24 h-24 rounded-2xl object-cover bg-white border-4 border-white shadow-md mx-auto xl:mx-0"
                />
                <div className="mt-3 text-center xl:text-left">
                  <h2 className="text-xl font-bold text-slate-900 tracking-tight">{clinic.name}</h2>
                  <p className="text-sm text-slate-500 flex items-center justify-center xl:justify-start gap-1 mt-1">
                    <MapPin size={14} strokeWidth={2} />
                    {clinic.city}
                  </p>
                  <span
                    className={`inline-flex items-center mt-2 px-2.5 py-1 rounded-full text-xs font-semibold ${
                      clinic.status === "active"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {clinic.status === "active" ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4">Quick Info</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="p-2 rounded-lg bg-teal-100 text-teal-700">
                    <Stethoscope size={18} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Appointments</p>
                    <p className="text-sm font-bold text-slate-900">{activity.appointments} received</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="p-2 rounded-lg bg-blue-100 text-blue-700">
                    <PawPrint size={18} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Clients</p>
                    <p className="text-sm font-bold text-slate-900">{activity.clients} reached</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700">
                    <Activity size={18} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Status</p>
                    <p className="text-sm font-bold text-slate-900">{clinic.status === "active" ? "Operating" : "Inactive"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="p-2 rounded-lg bg-amber-100 text-amber-700">
                    <TrendingUp size={18} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Revenue</p>
                    <p className="text-sm font-bold text-slate-900">{formatCurrency(activity.revenue)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-600 to-emerald-600 rounded-2xl shadow-md p-5 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-xl bg-white/20">
                  <CreditCard size={22} strokeWidth={2} />
                </div>
                <p className="text-sm font-medium text-white/90">Total Revenue</p>
              </div>
              <p className="text-2xl font-bold tracking-tight">{formatCurrency(activity.revenue)}</p>
              <p className="text-xs text-white/70 mt-1">Lifetime earnings via the platform</p>
            </div>
          </div>
        </div>

        {/* Products Sold Marquee */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">Products Sold</h3>
            <span className="text-sm text-slate-500">{activity.products} products available</span>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 py-6">
            <div className="flex gap-5 animate-marquee w-max">
              {marqueeProducts.map((product, index) => (
                <ProductCard key={`${product.id}-${index}`} product={product} />
              ))}
            </div>
            <style>{`
              @keyframes marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-33.33%); }
              }
              .animate-marquee {
                animation: marquee 25s linear infinite;
              }
              .animate-marquee:hover {
                animation-play-state: paused;
              }
            `}</style>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
