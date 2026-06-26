import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Package,
  Truck,
  Home,
  ArrowRight,
  Loader2,
} from "lucide-react";

import { getOrder } from "../../../api/orderApi";

export default function OrderSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const orderId = params.get("id");

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(orderId));

  useEffect(() => {
    if (!orderId) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const data = await getOrder(orderId);
        if (!cancelled) setOrder(data);
      } catch (err) {
        console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  const estimatedDelivery = (() => {
    if (order?.estimated_delivery) return order.estimated_delivery;
    const created = order?.created_at ? new Date(order.created_at) : new Date();
    const start = new Date(created);
    start.setDate(start.getDate() + 2);
    const end = new Date(created);
    end.setDate(end.getDate() + 4);
    const fmt = (d) =>
      d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    return `${fmt(start)} – ${fmt(end)}`;
  })();

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-10 text-center">
          {loading ? (
            <Loader2 size={56} className="mx-auto text-emerald-600 animate-spin" />
          ) : (
            <div className="mx-auto w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle2 size={48} className="text-emerald-600" />
            </div>
          )}
          <h1 className="text-4xl font-black mt-6 text-slate-900">
            Order placed
          </h1>
          {orderId ? (
            <p className="text-slate-600 mt-3">
              Thanks! Your order{" "}
              <span className="font-bold text-slate-900">#{orderId}</span> has
              been received.
            </p>
          ) : (
            <p className="text-slate-600 mt-3">
              Thanks! Your order has been received.
            </p>
          )}

          <div className="grid sm:grid-cols-2 gap-4 mt-10">
            <div className="bg-slate-50 rounded-2xl p-5 text-left">
              <Package className="text-emerald-600 mb-2" size={22} />
              <p className="text-xs text-slate-500 font-semibold uppercase">
                Order number
              </p>
              <p className="text-xl font-black text-slate-900 mt-1">
                #{orderId || "—"}
              </p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-5 text-left">
              <Truck className="text-emerald-600 mb-2" size={22} />
              <p className="text-xs text-slate-500 font-semibold uppercase">
                Estimated delivery
              </p>
              <p className="text-xl font-black text-slate-900 mt-1">
                {loading ? "…" : estimatedDelivery}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 mt-10">
            <Link
              to="/shop"
              className="flex items-center justify-center gap-2 bg-white border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 py-4 rounded-2xl font-bold transition"
            >
              <Home size={18} />
              Continue shopping
            </Link>
            <button
              onClick={() =>
                orderId ? navigate(`/orders/${orderId}`) : navigate("/orders")
              }
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold transition"
            >
              View order
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}