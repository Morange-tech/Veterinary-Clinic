import { ShoppingCart } from "lucide-react";
export default function RecentOrders({ orders = [] }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200">
      <div className="flex items-center gap-2 mb-5">
        <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
          <ShoppingCart size={20} strokeWidth={2} />
        </div>
        <h2 className="text-lg font-semibold text-slate-900">Recent Orders</h2>
      </div>

      {orders.length === 0 ? (
        <div className="py-10 text-center">
          <ShoppingCart size={32} className="mx-auto text-slate-300 mb-3" strokeWidth={1.5} />
          <p className="text-slate-500 font-medium text-sm">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-blue-50 transition-all duration-200 border border-slate-100 group"
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-900 truncate">{order.orderNumber}</p>
                <p className="text-xs text-slate-500 mt-1">{order.date}</p>
              </div>
              <span className="text-base font-bold text-blue-600">FCFA {order.total.toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}