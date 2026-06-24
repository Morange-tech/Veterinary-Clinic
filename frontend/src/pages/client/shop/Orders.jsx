import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getOrders } from "../../../api/orderApi";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getOrders();
        setOrders(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-red-500">
        {error}
      </div>
    );
  }

  if (!orders.length) {
    return (
      <div className="text-center py-20 text-slate-500">
        You have no orders yet.
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold mb-8">
          My Orders
        </h1>

        <div className="bg-white rounded-3xl border overflow-hidden">

          <table className="w-full">

            <thead>
              <tr className="border-b bg-slate-50">
                <th className="p-4 text-left">Order</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Total</th>
                <th className="p-4 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b">

                  <td className="p-4 font-medium">
                    {order.id}
                  </td>

                  <td className="p-4">
                    {new Date(order.date).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    FCFA {order.total}
                  </td>

                  <td className="p-4 flex items-center justify-between">
                    <span
                      className={`px-3 py-1 rounded-xl text-sm ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {order.status}
                    </span>

                    <Link
                      to={`/orders/${order.id}`}
                      className="text-emerald-600 hover:underline"
                    >
                      View Details
                    </Link>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}