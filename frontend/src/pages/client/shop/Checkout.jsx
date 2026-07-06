import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CreditCard,
  MapPin,
  Phone,
  User,
  Mail,
  ShieldCheck,
  Truck,
  ArrowLeft,
  NotebookPen,
  Lock,
  ChevronRight,
  ChevronLeft,
  ShoppingBag,
  Check,
  Banknote,
  Wallet,
} from "lucide-react";

import { useCart } from "../../../context/CartContext";
import { useToast } from "../../../components/ui/ToastProvider";
import { useAuth } from "../../../auth/useAuth";
import { createOrder } from "../../../api/orderApi";

const PLACEHOLDER = "https://placehold.co";
const STORAGE_URL = (
  import.meta.env.VITE_STORAGE_URL || "http://127.0.0"
).replace(/\/+$/, "");

const buildImageUrl = (image) => {
  if (!image) return PLACEHOLDER;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `${STORAGE_URL}/${image}`;
};

const STEPS = [
  { id: "review", title: "Review" },
  { id: "delivery", title: "Delivery" },
  { id: "payment", title: "Payment" },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [stepIndex, setStepIndex] = useState(0);
  const stepper = {
    all: STEPS,
    current: STEPS[stepIndex],
    index: stepIndex,
    isFirst: stepIndex === 0,
    isLast: stepIndex === STEPS.length - 1,
    next: () => setStepIndex((i) => Math.min(i + 1, STEPS.length - 1)),
    prev: () => setStepIndex((i) => Math.max(i - 1, 0)),
  };

  const { user, loading: authLoading } = useAuth();
  const { items, loading: cartLoading, subtotal, delivery, total, refresh } = useCart();

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });

  useEffect(() => {
    if (user) {
      const combinedName = `${user.fullName || ""} ${user.username || ""}`.trim();
      setForm({
        name: combinedName,
        phone: user.phone || "",
        email: user.email || "",
        address: user.address || "",
        notes: "",
      });
    }
  }, [user]);

  useEffect(() => {
    if (!cartLoading && items.length === 0 && !submitting) {
      navigate("/cart", { replace: true });
    }
  }, [cartLoading, items.length, navigate, submitting]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const validateDelivery = () => {
    const next = {};
    if (!form.phone.trim()) next.phone = "Phone is required";
    if (!form.address.trim()) next.address = "Delivery address is required";
    setErrors(next);
    if (Object.keys(next).length) {
      addToast("Please fix the highlighted fields", "error");
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (stepper.current.id === "delivery" && !validateDelivery()) return;
    if (!stepper.isLast) stepper.next();
  };

  const handleSubmit = async () => {
    if (!validateDelivery()) return;

    try {
      setSubmitting(true);
      const payload = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        payment_method: paymentMethod,
      };
      if (form.email.trim()) payload.email = form.email.trim();
      if (form.notes.trim()) payload.notes = form.notes.trim();

      const result = await createOrder(payload);
      const order = result?.data ?? result;
      const orderId = order?.id ?? order?.order_id;

      addToast("Order placed successfully!", "success");
      await refresh();

      const target = orderId
        ? `/order/success?id=${orderId}`
        : "/order/success";
      navigate(target, { replace: true });
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Could not place your order. Please try again.";
      addToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading session...</div>;
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-emerald-700 font-medium mb-6"
        >
          <ArrowLeft size={18} />
          Back to cart
        </Link>

        <h1 className="text-4xl lg:text-5xl font-black mb-2 text-slate-900">
          Checkout
        </h1>
        <p className="text-slate-500 mb-8">
          Complete your purchase in a few simple steps.
        </p>

        <StepperHeader stepper={stepper} />

        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2">
            {stepper.current.id === "review" && (
              <ReviewStep items={items} subtotal={subtotal} delivery={delivery} total={total} />
            )}
            {stepper.current.id === "delivery" && (
              <DeliveryStep form={form} errors={errors} onChange={handleChange} />
            )}
            {stepper.current.id === "payment" && (
              <PaymentStep
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
                form={form}
                items={items}
                subtotal={subtotal}
                delivery={delivery}
                total={total}
                submitting={submitting}
                onSubmit={handleSubmit}
              />
            )}

            <div className="flex items-center justify-between mt-8">
              <button
                type="button"
                disabled={stepper.isFirst || submitting}
                onClick={stepper.prev}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-white disabled:opacity-40 transition"
              >
                <ChevronLeft size={18} /> Back
              </button>

              {stepper.isLast ? null : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition"
                >
                  Continue <ChevronRight size={18} />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 sticky top-24">
              <h2 className="text-2xl font-bold mb-5 text-slate-900">Order summary</h2>
              <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
                {items.map((item) => (
                  <OrderItem key={item.id} item={item} />
                ))}
              </div>
              <hr className="my-5 border-slate-200" />
              <div className="space-y-3 text-slate-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">FCFA {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span className="font-semibold">FCFA {delivery.toLocaleString()}</span>
                </div>
              </div>
              <hr className="my-5 border-slate-200" />
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-2xl font-black text-emerald-600">
                  FCFA {total.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
              <div className="flex gap-3">
                <ShieldCheck className="text-emerald-600 flex-shrink-0 mt-0.5" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Safe payments</h3>
                  <p className="text-slate-500 text-xs mt-1 leading-5">All transactions are protected.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Truck className="text-emerald-600 flex-shrink-0 mt-0.5" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Fast delivery</h3>
                  <p className="text-slate-500 text-xs mt-1 leading-5">Delivered directly to your location.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CreditCard className="text-emerald-600 flex-shrink-0 mt-0.5" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Easy ordering</h3>
                  <p className="text-slate-500 text-xs mt-1 leading-5">Confirm your order in one click.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepperHeader({ stepper }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
      <div className="flex items-center justify-between">
        {stepper.all.map((step, idx) => {
          const isActive = stepper.current.id === step.id;
          const isCompleted = idx < stepper.index;
          const stepNumber = idx + 1;

          return (
            <div key={step.id} className="flex items-center flex-1 last:flex-initial">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition ${
                    isActive
                      ? "bg-emerald-600 border-emerald-600 text-white"
                      : isCompleted
                      ? "bg-emerald-100 border-emerald-600 text-emerald-700"
                      : "bg-white border-slate-300 text-slate-500"
                  }`}
                >
                  {isCompleted ? <Check size={18} /> : stepNumber}
                </div>
                <span
                  className={`text-xs font-semibold ${
                    isActive ? "text-emerald-700" : isCompleted ? "text-emerald-600" : "text-slate-400"
                  }`}
                >
                  {step.title}
                </span>
              </div>
              {idx < stepper.all.length - 1 && (
                <div
                  className={`h-1 flex-1 mx-3 rounded-full transition ${
                    isCompleted ? "bg-emerald-500" : "bg-slate-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ReviewStep({ items, subtotal, delivery, total }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-600">
          <ShoppingBag size={22} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Review your cart</h2>
          <p className="text-slate-500 text-sm">Verify items and quantities before delivery.</p>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <OrderItem key={item.id} item={item} large />
        ))}
      </div>

      <div className="mt-6 bg-slate-50 rounded-2xl p-5 space-y-2 text-sm">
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
  );
}

function DeliveryStep({ form, errors, onChange }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-600">
          <MapPin size={22} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Delivery information</h2>
          <p className="text-slate-500 text-sm">Where should we send your order?</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field
          icon={User}
          label="Full name"
          name="name"
          value={form.name}
          onChange={onChange}
          placeholder="John Doe"
        />
        <Field
          icon={Phone}
          label="Phone number"
          name="phone"
          value={form.phone}
          onChange={onChange}
          placeholder="+237 6XX XXX XXX"
          required
          error={errors.phone}
        />
      </div>

      <div className="mt-5">
        <Field
          icon={Mail}
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={onChange}
          placeholder="you@example.com"
        />
      </div>

      <div className="mt-5">
        <label className="font-semibold text-slate-700 mb-2 block">
          Delivery address <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <MapPin size={20} className="absolute left-4 top-4 text-slate-400" />
          <textarea
            rows={4}
            name="address"
            required
            value={form.address}
            onChange={onChange}
            placeholder="Street, neighborhood, city, country..."
            className={`w-full border rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 transition resize-none ${
              errors.address
                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                : "border-slate-200 focus:border-emerald-500 focus:ring-emerald-100"
            }`}
          />
        </div>
        {errors.address && <p className="text-red-600 text-sm mt-2">{errors.address}</p>}
      </div>

      <div className="mt-5">
        <label className="font-semibold text-slate-700 mb-2 block">
          Delivery notes (optional)
        </label>
        <div className="relative">
          <NotebookPen size={20} className="absolute left-4 top-4 text-slate-400" />
          <textarea
            rows={3}
            name="notes"
            value={form.notes}
            onChange={onChange}
            placeholder="Landmark, gate code, preferred delivery time..."
            className="w-full border border-slate-200 rounded-2xl pl-12 pr-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 resize-none transition"
          />
        </div>
      </div>
    </div>
  );
}

function PaymentStep({ paymentMethod, setPaymentMethod, form, items, subtotal, delivery, total, submitting, onSubmit }) {
  const methods = [
    { id: "card", label: "Credit / Debit card", icon: CreditCard },
    { id: "mobile", label: "Mobile money", icon: Wallet },
    { id: "cod", label: "Cash on delivery", icon: Banknote },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-600">
          <Lock size={22} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Payment</h2>
          <p className="text-slate-500 text-sm">Choose how you want to pay.</p>
        </div>
      </div>

      <div className="space-y-3 mb-8">
        {methods.map((method) => {
          const Icon = method.icon;
          const selected = paymentMethod === method.id;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => setPaymentMethod(method.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition text-left ${
                selected
                  ? "border-emerald-600 bg-emerald-50"
                  : "border-slate-200 hover:border-emerald-300"
              }`}
            >
              <div
                className={`p-2 rounded-xl ${
                  selected ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500"
                }`}
              >
                <Icon size={20} />
              </div>
              <span className="font-semibold text-slate-900 flex-1">{method.label}</span>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selected ? "border-emerald-600" : "border-slate-300"
                }`}
              >
                {selected && <div className="w-2.5 h-2.5 rounded-full bg-emerald-600" />}
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-slate-50 rounded-2xl p-5 space-y-3 mb-6">
        <h3 className="font-bold text-slate-900">Final summary</h3>
        <div className="flex justify-between text-sm text-slate-600">
          <span>{items.length} {items.length === 1 ? "item" : "items"}</span>
          <span className="font-semibold">FCFA {subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm text-slate-600">
          <span>Delivery</span>
          <span className="font-semibold">FCFA {delivery.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm text-slate-600">
          <span>Payment method</span>
          <span className="font-semibold capitalize">{paymentMethod.replace("-", " ")}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Deliver to</span>
          <span className="font-medium text-slate-900 text-right max-w-xs truncate">
            {form.address || "—"}
          </span>
        </div>
        <div className="flex justify-between text-slate-900 font-bold text-base pt-2 border-t border-slate-200">
          <span>Total</span>
          <span>FCFA {total.toLocaleString()}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={submitting}
        className="w-full flex justify-center items-center gap-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white py-5 rounded-2xl font-bold text-lg transition"
      >
        {submitting ? (
          "Placing order..."
        ) : (
          <>
            <CreditCard size={22} />
            Place order
          </>
        )}
      </button>
      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
        <Lock size={14} />
        Secure checkout
      </div>
    </div>
  );
}

function OrderItem({ item, large = false }) {
  return (
    <div className={`flex gap-4 items-center ${large ? "p-4 rounded-2xl border border-slate-100" : ""}`}>
      <img
        src={buildImageUrl(item.image)}
        alt={item.name}
        className={`${large ? "w-20 h-20" : "w-14 h-14"} rounded-xl object-cover bg-slate-100 flex-shrink-0`}
        onError={(e) => {
          e.currentTarget.src = PLACEHOLDER;
        }}
      />
      <div className="flex-1 min-w-0">
        <p className={`font-semibold text-slate-900 line-clamp-1 ${large ? "text-base" : "text-sm"}`}>
          {item.name}
        </p>
        <p className={`text-slate-500 ${large ? "text-sm" : "text-xs"}`}>
          {item.quantity} × FCFA {Number(item.price).toLocaleString()}
        </p>
      </div>
      <p className={`font-bold text-slate-900 whitespace-nowrap ${large ? "text-base" : "text-sm"}`}>
        FCFA {(Number(item.price) * Number(item.quantity)).toLocaleString()}
      </p>
    </div>
  );
}

function Field({ icon: Icon, label, error, ...inputProps }) {
  return (
    <div>
      <label className="font-semibold text-slate-700 mb-2 block">
        {label}
        {inputProps.required && <span className="text-red-500"> *</span>}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
        )}
        <input
          {...inputProps}
          className={`w-full border rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 transition ${
            error
              ? "border-red-400 focus:border-red-500 focus:ring-red-100"
              : "border-slate-200 focus:border-emerald-500 focus:ring-emerald-100"
          }`}
        />
      </div>
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </div>
  );
}
