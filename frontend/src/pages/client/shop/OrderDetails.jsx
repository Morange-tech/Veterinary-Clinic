import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Package,
  Calendar,
  User,
  Phone,
  MapPin,
  CreditCard,
  CheckCircle,
  Truck,
  NotebookPen,
  ArrowLeft,
  Clock,
  Home,
} from "lucide-react";

import StatusBadge from "../../../components/shop/StatusBadge";
import { getOrder } from "../../../api/orderApi";
import { SkeletonDetails } from "../../../components/ui/Skeleton";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import PageMeta from "../../../components/seo/PageMeta";

const PLACEHOLDER = "https://placehold.co/120x120?text=Pet";
const STORAGE_URL = (
  import.meta.env.VITE_STORAGE_URL || "http://127.0.0.1:8000/storage/"
).replace(/\/+$/, "");

const buildImageUrl = (image) => {
  if (!image) return null;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `${STORAGE_URL}/${image}`;
};

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getOrder(id);
        if (!cancelled) setOrder(data);
      } catch (err) {
        console.error("Failed to load order", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return <SkeletonDetails />;
  }

  if (!order) {
    return (
      <div className="text-center py-20 px-6">
        <Package size={80} className="mx-auto text-slate-300" />
        <h2 className="text-3xl font-bold mt-6 text-slate-900">
          Order not found
        </h2>
        <Link
          to="/orders"
          className="inline-flex items-center gap-2 mt-8 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold transition"
        >
          <ArrowLeft size={18} />
          Back to orders
        </Link>
      </div>
    );
  }

  const dateLabel = order.created_at
    ? new Date(order.created_at).toLocaleDateString(undefined, {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "—";

  const computedSubtotal =
    order.items?.reduce(
      (sum, item) =>
        sum +
        Number(item.unit_price || item.price || 0) * Number(item.quantity || 0),
      0
    ) ?? 0;

  const subtotal = order.subtotal != null ? Number(order.subtotal) : computedSubtotal;
  const deliveryFee = Number(order.delivery_fee ?? 0);
  const total = order.total != null ? Number(order.total) : subtotal + deliveryFee;

  const hasCustomer = !!order.customer;
  const hasContact = !!(order.phone || order.address);
  const hasNotes = !!order.notes;

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageMeta title={`Order #${order.id}`} description="View your order details." />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            { label: "My orders", href: "/orders" },
            { label: `Order #${order.id}` },
          ]}
        />

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <div className="flex justify-between items-center flex-wrap gap-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center">
                <Package className="text-emerald-600" size={26} />
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-black text-slate-900">
                  Order #{order.id}
                </h1>
                <div className="flex items-center gap-2 mt-3 text-slate-500">
                  <Calendar size={16} />
                  {dateLabel}
                </div>
              </div>
            </div>
            <StatusBadge status={order.status} size="lg" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {(hasCustomer || hasContact) && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
              <h2 className="font-bold text-2xl mb-6 text-slate-900">
                Customer information
              </h2>
              <div className="space-y-5">
                {hasCustomer && (
                  <InfoRow
                    icon={User}
                    label="Customer"
                    value={
                      typeof order.customer === "string"
                        ? order.customer
                        : order.customer?.name || "—"
                    }
                  />
                )}
                {order.phone && (
                  <InfoRow icon={Phone} label="Phone" value={order.phone} />
                )}
                {order.address && (
                  <InfoRow icon={MapPin} label="Address" value={order.address} />
                )}
                {order.payment_method && (
                  <InfoRow
                    icon={CreditCard}
                    label="Payment method"
                    value={order.payment_method}
                  />
                )}
              </div>
            </div>
          )}

          <div
            className={`bg-white rounded-3xl border border-slate-200 shadow-sm p-8 ${
              !(hasCustomer || hasContact) ? "md:col-span-2" : ""
            }`}
          >
            <h2 className="font-bold text-2xl mb-6 text-slate-900">
              Payment summary
            </h2>
            <div className="space-y-4">
              <Row label="Subtotal" value={`FCFA ${subtotal.toLocaleString()}`} />
              <Row
                label="Delivery"
                value={
                  deliveryFee > 0
                    ? `FCFA ${deliveryFee.toLocaleString()}`
                    : "Calculated at delivery"
                }
                muted={deliveryFee === 0}
              />
              <hr className="border-slate-200" />
              <Row
                label="Total"
                value={`FCFA ${total.toLocaleString()}`}
                highlight
              />
              <div className="flex items-center gap-3 mt-6 p-4 rounded-2xl bg-emerald-50 text-emerald-800 text-sm">
                <CheckCircle size={20} className="text-emerald-600" />
                <span>
                  Payment will be handled according to clinic policy on
                  delivery.
                </span>
              </div>
            </div>
          </div>
        </div>

        {hasNotes && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 mt-6">
            <div className="flex items-center gap-3 mb-3">
              <NotebookPen className="text-emerald-600" size={22} />
              <h2 className="font-bold text-2xl text-slate-900">
                Delivery notes
              </h2>
            </div>
            <p className="text-slate-700 leading-7 whitespace-pre-line">
              {order.notes}
            </p>
          </div>
        )}

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 mt-6">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="text-emerald-600" size={22} />
            <h2 className="font-bold text-2xl text-slate-900">Order status</h2>
          </div>
          <OrderStatusTimeline status={order.status} timeline={order.timeline} />
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 mt-6">
          <div className="flex items-center gap-3 mb-6">
            <Truck className="text-emerald-600" size={22} />
            <h2 className="text-2xl font-bold text-slate-900">
              Ordered products
            </h2>
          </div>
          <div className="space-y-5">
            {order.items?.length > 0 ? (
              order.items.map((item, idx) => {
                const imageUrl = buildImageUrl(item.image) || PLACEHOLDER;
                const lineTotal =
                  item.line_total != null
                    ? Number(item.line_total)
                    : Number(item.unit_price || item.price || 0) *
                      Number(item.quantity || 0);
                return (
                  <div
                    key={item.id ?? `item-${item.product_id}-${idx}`}
                    className="flex items-center gap-4 border-b border-slate-100 last:border-b-0 pb-5 last:pb-0"
                  >
                    <img
                      src={imageUrl}
                      alt={item.name || `Product #${item.product_id}`}
                      className="w-20 h-20 rounded-2xl object-cover bg-slate-100 flex-shrink-0"
                      onError={(e) => {
                        e.currentTarget.src = PLACEHOLDER;
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg text-slate-900">
                        {item.name || `Product #${item.product_id}`}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        Quantity: {item.quantity} · Unit price: FCFA{" "}
                        {Number(item.unit_price || item.price || 0).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-600">
                        FCFA {lineTotal.toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-slate-500 text-sm">No items in this order.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  const Icon = icon;
  return (
    <div className="flex gap-4">
      <Icon className="text-emerald-600 flex-shrink-0 mt-0.5" size={22} />
      <div className="min-w-0">
        <p className="text-xs text-slate-500 font-semibold uppercase">{label}</p>
        <h3 className="font-semibold text-slate-900 mt-0.5 break-words">
          {value}
        </h3>
      </div>
    </div>
  );
}

function Row({ label, value, highlight, muted }) {
  if (highlight) {
    return (
      <div className="flex justify-between items-end text-2xl font-black">
        <span className="text-slate-900">{label}</span>
        <span className="text-emerald-600">{value}</span>
      </div>
    );
  }
  return (
    <div className="flex justify-between">
      <span className="text-slate-700">{label}</span>
      <span
        className={`font-semibold ${
          muted ? "text-slate-400 italic" : "text-slate-900"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function OrderStatusTimeline({ status, timeline }) {
  const steps = [
    { id: "pending", label: "Order placed", icon: CheckCircle },
    { id: "processing", label: "Processing", icon: Package },
    { id: "shipped", label: "Out for delivery", icon: Truck },
    { id: "delivered", label: "Delivered", icon: Home },
  ];

  const statusIndex = (() => {
    const s = (status || "pending").toLowerCase();
    if (s === "delivered" || s === "completed") return 3;
    if (s === "shipped" || s === "out for delivery" || s === "out_for_delivery") return 2;
    if (s === "processing") return 1;
    return 0;
  })();

  const events = Array.isArray(timeline) ? timeline : [];

  return (
    <div className="relative">
      {steps.map((step, idx) => {
        const Icon = step.icon;
        const completed = idx <= statusIndex;
        const active = idx === statusIndex;
        return (
          <div key={step.id} className="flex gap-4 relative">
            {idx < steps.length - 1 && (
              <div
                className={`absolute left-5 top-10 bottom-0 w-0.5 ${
                  completed ? "bg-emerald-500" : "bg-slate-200"
                }`}
              />
            )}
            <div
              className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 flex-shrink-0 ${
                completed
                  ? active
                    ? "bg-emerald-600 border-emerald-600 text-white"
                    : "bg-emerald-100 border-emerald-600 text-emerald-700"
                  : "bg-white border-slate-300 text-slate-400"
              }`}
            >
              <Icon size={18} />
            </div>
            <div className="pb-8 flex-1">
              <p
                className={`font-bold ${
                  completed ? (active ? "text-emerald-700" : "text-emerald-600") : "text-slate-500"
                }`}
              >
                {step.label}
              </p>
              <p className="text-sm text-slate-500">{active ? `Current status: ${status}` : "Pending"}</p>
              {active && events.length > 0 && (
                <p className="text-xs text-slate-400 mt-1">
                  Updated {new Date(events[events.length - 1].at).toLocaleString()}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}