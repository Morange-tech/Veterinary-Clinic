import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Package,
  Truck,
  Home,
  ArrowRight,
  ClipboardList,
  MapPin,
  CalendarClock,
} from "lucide-react";

import { getOrder } from "../../../api/orderApi";
import { Skeleton, SkeletonCard } from "../../../components/ui/Skeleton";
import SuccessAnimation from "../../../components/ui/SuccessAnimation";

const PLACEHOLDER = "https://placehold.co";
const STORAGE_URL = (
  import.meta.env.VITE_STORAGE_URL || "http://127.0.0.1:8000/storage/"
).replace(/\/+$/, "");

const buildImageUrl = (image) => {
  if (!image) return PLACEHOLDER;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `${STORAGE_URL}/${image}`;
};

const timeline = [
  { label: "Order placed", description: "We received your order", icon: CheckCircle2 },
  { label: "Processing", description: "Preparing your items", icon: Package },
  { label: "Out for delivery", description: "On its way to you", icon: Truck },
  { label: "Delivered", description: "Enjoy your purchase", icon: Home },
];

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

  const subtotal = order?.subtotal ?? 0;
  const delivery = order?.delivery_fee ?? 0;
  const total = order?.total ?? subtotal + delivery;

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-10">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-emerald-700 font-medium mb-6"
        >
          <Home size={18} />
          Back to shop
        </Link>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 md:p-10 text-center">
          {loading ? (
            <div className="mx-auto w-20 h-20">
              <Skeleton className="w-20 h-20 rounded-full" />
            </div>
          ) : (
            <div className="flex justify-center">
              <SuccessAnimation size={80} />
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
        </div>

        {loading ? (
          <div className="mt-6 bg-white rounded-3xl border border-slate-200 shadow-sm p-8 space-y-4">
            <Skeleton className="h-6 w-48" />
            <SkeletonCard lines={3} />
            <SkeletonCard lines={3} />
            <SkeletonCard lines={3} />
          </div>
        ) : (
          <div className="mt-6 bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <CalendarClock size={22} className="text-emerald-600" />
              What happens next
            </h2>
            <div className="relative">
              {timeline.map((step, idx) => {
                const Icon = step.icon;
                const completed = idx === 0;
                return (
                  <div key={step.label} className="flex gap-4 relative">
                    {idx < timeline.length - 1 && (
                      <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-slate-200" />
                    )}
                    <div
                      className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 flex-shrink-0 ${
                        completed
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "bg-white border-slate-300 text-slate-400"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="pb-8">
                      <p className={`font-bold ${completed ? "text-emerald-700" : "text-slate-500"}`}>
                        {step.label}
                      </p>
                      <p className="text-sm text-slate-500">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-100 rounded-xl text-emerald-600">
                <ClipboardList size={20} />
              </div>
              <h3 className="font-bold text-slate-900">Order details</h3>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Order number</span>
                <span className="font-semibold text-slate-900">#{orderId || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Estimated delivery</span>
                <span className="font-semibold text-slate-900">{estimatedDelivery}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment</span>
                <span className="font-semibold text-slate-900 capitalize">
                  {order?.payment_method?.replace("-", " ") || "—"}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-100 rounded-xl text-emerald-600">
                <MapPin size={20} />
              </div>
              <h3 className="font-bold text-slate-900">Delivery address</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {order?.address || "—"}
            </p>
          </div>
        </div>

        {order?.items && order.items.length > 0 && (
          <div className="mt-6 bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-5">Order items</h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <img
                    src={buildImageUrl(item.image || item.image_url)}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover bg-slate-100 flex-shrink-0"
                    onError={(e) => {
                      e.currentTarget.src = PLACEHOLDER;
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 line-clamp-1">{item.name}</p>
                    <p className="text-sm text-slate-500">
                      {item.quantity} × FCFA {Number(item.unit_price || item.price || 0).toLocaleString()}
                    </p>
                  </div>
                  <p className="font-bold text-slate-900 whitespace-nowrap">
                    FCFA {(Number(item.unit_price || item.price || 0) * Number(item.quantity || 0)).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-slate-200 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold">FCFA {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span className="font-semibold">FCFA {delivery.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-900 font-bold text-base pt-2 border-t border-slate-200">
                <span>Total</span>
                <span>FCFA {total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-3 mt-8">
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
            View full order
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}