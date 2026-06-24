import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { getOrder } from "../../../api/orderApi";

export default function OrderDetails() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getOrder(id);
        setOrder(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load order");
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="text-center py-20 text-red-500">
        {error || "Order not found"}
      </div>
    );
  }

  const subtotal = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const deliveryFee = order.deliveryFee || 2000;

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-10">

        <div className="bg-white rounded-3xl border p-8">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-8">

            <div>
              <h1 className="text-3xl font-bold">
                {order.id}
              </h1>

              <p className="text-slate-500 mt-2">
                {new Date(order.date).toLocaleDateString()}
              </p>
            </div>

            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-xl">
              {order.status}
            </span>

          </div>

          {/* CUSTOMER INFO */}
          <div className="grid md:grid-cols-2 gap-6 mb-10">

            <div>
              <h3 className="font-semibold mb-2">Customer</h3>
              <p>{order.customerName}</p>
              <p>{order.phone}</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Delivery Address</h3>
              <p>{order.address}</p>
            </div>

          </div>

          {/* ITEMS */}
          <h2 className="text-2xl font-bold mb-6">
            Products
          </h2>

          <div className="space-y-4">

            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between border-b pb-4"
              >
                <div>
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-slate-500">
                    Qty: {item.quantity}
                  </p>
                </div>

                <span>
                  FCFA {item.price * item.quantity}
                </span>
              </div>
            ))}

          </div>

          {/* TOTAL */}
          <div className="mt-8 border-t pt-6 space-y-3">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>FCFA {subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery</span>
              <span>FCFA {deliveryFee}</span>
            </div>

            <div className="flex justify-between font-bold text-xl">
              <span>Total</span>
              <span>FCFA {subtotal + deliveryFee}</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}