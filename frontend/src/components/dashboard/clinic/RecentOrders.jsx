import { ShoppingCart } from "lucide-react";
export default function RecentOrders({ orders = [] }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <ShoppingCart size={24} className="text-blue-600" />
        Recent Orders
      </h2>

      {orders.length === 0 ? (
        <div className="py-8 text-center">
          <ShoppingCart size={32} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500 font-medium">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-blue-50 transition-all duration-300 border border-gray-100 group"
            >
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{order.orderNumber}</p>
                <p className="text-xs text-gray-500 mt-1">{order.date}</p>
              </div>
              <span className="text-lg font-bold text-blue-600">FCFA {order.total.toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}