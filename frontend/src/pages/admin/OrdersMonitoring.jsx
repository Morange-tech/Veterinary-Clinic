import { ShoppingCart } from "lucide-react";
import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";

export default function OrdersMonitoring() {
  return (
    <DashboardLayout>
      <div className="w-full overflow-x-hidden">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <div className="p-2 rounded-xl bg-teal-100 text-teal-700">
              <ShoppingCart size={24} strokeWidth={2} />
            </div>
            Orders Monitoring
          </h1>
          <p className="text-slate-500 text-sm mt-1">Track orders across all clinics.</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center text-slate-500">
          Orders monitoring page is under construction.
        </div>
      </div>
    </DashboardLayout>
  );
}
