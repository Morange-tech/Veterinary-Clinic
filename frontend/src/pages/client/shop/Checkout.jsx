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
} from "lucide-react";

import { useCart } from "../../../context/CartContext";
import { useToast } from "../../../context/ToastContext";
import { useAuth } from "../../../auth/useAuth"; // ✅ Import exact de votre hook d'authentification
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

export default function Checkout() {
  const navigate = useNavigate();
  const toast = useToast();
  
  // ✅ Extraction de user et loading depuis votre contexte d'authentification réactif
  const { user, loading: authLoading } = useAuth(); 
  const { items, loading: cartLoading, subtotal, delivery, total, refresh } = useCart();

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });

      // 3. Dynamic automatic pre-filling from active AuthContext user session
  useEffect(() => {
    if (user) {
      // Combine username and full_name (e.g., "Bryan (ekane)" or "Bryan ekane")
      const combinedName = `${user.fullName} ${user.username} `;

      setForm({
        name: combinedName,
        phone: user.phone || "",
        email: user.email || "",
        address: user.address || "",
        notes: "",
      });
    }
  }, [user]);






  // ✅ Redirection sécurisée vers le panier si vide, sans couper la redirection de succès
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.phone.trim()) next.phone = "Phone is required";
    if (!form.address.trim()) next.address = "Delivery address is required";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      };
      if (form.notes.trim()) payload.notes = form.notes.trim();

      const result = await createOrder(payload);
      const order = result?.data ?? result;
      const orderId = order?.id ?? order?.order_id;

      toast.success("Order placed successfully!");
      await refresh(); // Vide le panier sur le serveur et l'UI

      const target = orderId
        ? `/orders/success?id=${orderId}`
        : "/orders/success";
      navigate(target, { replace: true });
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Could not place your order. Please try again.";
      toast.error(msg);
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
          Review your order and confirm delivery details.
        </p>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6 text-slate-900">
                Delivery information
              </h2>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field
                  icon={User}
                  label="Full name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                />
                <Field
                  icon={Phone}
                  label="Phone number"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                    onChange={handleChange}
                    placeholder="Street, neighborhood, city, country..."
                    className={`w-full border rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 transition resize-none ${
                      errors.address
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-200 focus:border-emerald-500 focus:ring-emerald-100"
                    }`}
                  />
                </div>
                {errors.address && (
                  <p className="text-red-600 text-sm mt-2">{errors.address}</p>
                )}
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
                    onChange={handleChange}
                    placeholder="Landmark, gate code, preferred delivery time..."
                    className="w-full border border-slate-200 rounded-2xl pl-12 pr-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 resize-none transition"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 sticky top-24">
              <h2 className="text-2xl font-bold mb-5 text-slate-900">
                Order summary
              </h2>
              <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <img
                      src={buildImageUrl(item.image)}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover bg-slate-100 flex-shrink-0"
                      onError={(e) => {
                        e.currentTarget.src = PLACEHOLDER;
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 line-clamp-1">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.quantity} × FCFA {Number(item.price).toLocaleString()}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-slate-900 whitespace-nowrap">
                      FCFA {(Number(item.price) * Number(item.quantity)).toLocaleString()}
                    </p>
                  </div>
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
              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full flex justify-center items-center gap-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white py-5 rounded-2xl font-bold text-lg transition"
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
        </form>
      </div>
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
