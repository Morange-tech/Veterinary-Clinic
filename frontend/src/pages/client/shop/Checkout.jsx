import { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate, useNavigationType } from "react-router-dom";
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
  Loader2,
  CalendarClock,
} from "lucide-react";

import { useCart } from "../../../context/CartContext";
import { useToast } from "../../../components/ui/ToastProvider";
import { useAuth } from "../../../auth/useAuth";
import { createOrder } from "../../../api/orderApi";
import {
  initiatePayment,
  pollPayment,
} from "../../../services/paymentService";
import MTNLogo from "../../../assets/mtn.svg";
import OrangeLogo from "../../../assets/orange.svg";

const PLACEHOLDER = "../../images/pet-placeholder.webp";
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
  const location = useLocation();
  const navigationType = useNavigationType();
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
  const [paymentForm, setPaymentForm] = useState({
    phone: "",
    cardHolder: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [paymentErrors, setPaymentErrors] = useState({});
  const [paymentFailure, setPaymentFailure] = useState(null);
  const [paymentPhoneTouched, setPaymentPhoneTouched] = useState(false);
  const [paymentPollingRef, setPaymentPollingRef] = useState(null);
  const [stepForcedNotice, setStepForcedNotice] = useState(null);
  const pollingIntervalRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });

  // --- Persist checkout state in session storage so going back/forward doesn't clear data ---
  const STORAGE_KEY = "checkout_state_v1";
  const initialStepLoadedRef = useRef(false);
  useEffect(() => {
    try {
      // Load persisted form data
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.form) setForm((f) => ({ ...f, ...parsed.form }));
        if (parsed.paymentMethod) setPaymentMethod(parsed.paymentMethod);
        if (parsed.paymentForm) setPaymentForm((p) => ({ ...p, ...parsed.paymentForm }));
      }

      const runQuerySync = !initialStepLoadedRef.current || navigationType === "POP";
      if (runQuerySync) {
        const params = new URLSearchParams(location.search);
        const stepParam = params.get("step");
        if (stepParam) {
          const idx = STEPS.findIndex((s) => s.id === stepParam);
          if (idx >= 0) {
            setStepIndex(idx);
            if (idx !== 0) setStepForcedNotice(stepParam);
          } else if (!Number.isNaN(Number(stepParam))) {
            const numeric = Math.max(0, Math.min(STEPS.length - 1, Number(stepParam)));
            setStepIndex(numeric);
            if (numeric !== 0) setStepForcedNotice(STEPS[numeric]?.id ?? null);
          }
        } else if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.stepIndex != null) setStepIndex(parsed.stepIndex);
        }
        initialStepLoadedRef.current = true;
      }
    } catch {
      // ignore
    }
  }, [location.search, navigationType]);

  useEffect(() => {
    const data = {
      stepIndex,
      form,
      paymentMethod,
      paymentForm,
    };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [stepIndex, form, paymentMethod, paymentForm]);

  useEffect(() => {
    if (!stepForcedNotice) return;
    const title = STEPS.find((s) => s.id === stepForcedNotice)?.title || stepForcedNotice;
    addToast(`Resuming checkout at ${title}`, "success");
    setStepForcedNotice(null);
  }, [stepForcedNotice, addToast]);

  useEffect(() => {
    const currentStep = STEPS[stepIndex].id;
    const params = new URLSearchParams(location.search);
    if (params.get("step") !== currentStep) {
      params.set("step", currentStep);
      navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    }
  }, [stepIndex, location.pathname, location.search, navigate]);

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
    if (paymentMethod === "mobile" && !paymentPhoneTouched) {
      setPaymentForm((prev) => ({ ...prev, phone: form.phone || "" }));
    }
  }, [form.phone, paymentMethod, paymentPhoneTouched]);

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

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentForm((prev) => ({ ...prev, [name]: value }));
    if (name === "phone") setPaymentPhoneTouched(true);
    if (paymentErrors[name]) setPaymentErrors((p) => ({ ...p, [name]: undefined }));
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

  const validatePayment = () => {
    const next = {};
    if (paymentMethod === "mobile") {
      if (!paymentForm.phone.trim()) {
        next.phone = "Payment phone is required";
      } else if (!/^\+?\d{8,15}$/.test(paymentForm.phone.trim())) {
        next.phone = "Enter a valid phone number";
      }
    } else {
      if (!paymentForm.cardHolder.trim()) next.cardHolder = "Card holder name is required";
      const cardNumber = paymentForm.cardNumber.replace(/\s+/g, "");
      if (!/^\d{12,19}$/.test(cardNumber)) next.cardNumber = "Enter a valid card number";
      if (!/^\d{2}\/\d{2,4}$/.test(paymentForm.expiry.trim())) next.expiry = "Expiry must be MM/YY";
      if (!/^\d{3,4}$/.test(paymentForm.cvv.trim())) next.cvv = "CVV must be 3 or 4 digits";
    }
    setPaymentErrors(next);
    if (Object.keys(next).length) {
      addToast("Please fix the payment fields", "error");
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
    if (!validatePayment()) return;
    // Start payment initiation (do NOT create order yet)
    setPaymentFailure(null);
    setSubmitting(true);
    try {
      const init = await initiatePayment({
        method: paymentMethod,
        amount: total,
        paymentPhone: paymentForm.phone.trim(),
        cardDetails: {
          cardHolder: paymentForm.cardHolder.trim(),
          cardNumber: paymentForm.cardNumber.replace(/\s+/g, ""),
          expiry: paymentForm.expiry.trim(),
          cvv: paymentForm.cvv.trim(),
        },
      });

      if (!init || !init.transaction_reference) {
        throw new Error("Could not initiate payment");
      }

      // Enter polling/waiting state
      setPaymentPollingRef(init.transaction_reference);
      // polling is handled by effect below
    } catch (err) {
      console.error(err);
      setPaymentFailure("Could not start payment. Please try again.");
      setSubmitting(false);
    }
  };

  // Polling effect: watches paymentPollingRef and polls until final state
  useEffect(() => {
    if (!paymentPollingRef) return undefined;

    let cancelled = false;
    const poll = async () => {
      try {
        const res = await pollPayment(paymentPollingRef);
        if (cancelled) return;
        if (res.status === "successful") {
          // create order now
          const payload = {
            name: form.name.trim(),
            phone: form.phone.trim(),
            email: form.email.trim() || undefined,
            address: form.address.trim(),
            notes: form.notes.trim() || undefined,
            payment_method: paymentMethod,
            payment_phone: paymentMethod === "mobile" ? (res.payment_phone || paymentForm.phone.trim()) : undefined,
            payment_provider: detectProvider(paymentForm.phone || form.phone),
            payment_status: "paid",
            payment_date: res.payment_date,
            transaction_reference: res.transaction_reference,
            items: items.map((item) => ({
              product_id: item.productId,
              quantity: item.quantity,
              unit_price: item.price,
            })),
            subtotal,
            delivery_fee: delivery,
            total,
            payment_meta: {
              card_last4: res.card_last4 || null,
              payment_request: res.message,
            },
          };

          try {
            // Final client-side stock check before creating order
            const outOfStockItem = items.find((it) => Number(it.quantity) > Number(it.stock || 0));
            if (outOfStockItem) {
              setPaymentFailure(`Cannot create order: ${outOfStockItem.name} has insufficient stock.`);
              setSubmitting(false);
              setPaymentPollingRef(null);
              return;
            }

            const result = await createOrder(payload);
            const order = result;
            const orderId = order?.id ?? order?.order_id;
            addToast("Payment successful — order created", "success");
            await refresh();
            navigate(orderId ? `/order/success?id=${orderId}` : "/order/success", { replace: true });
          } catch (err) {
            console.error("Order creation failed after payment", err);
            setPaymentFailure("Payment succeeded but we could not create your order. Contact support.");
            setSubmitting(false);
            setPaymentPollingRef(null);
          }
        } else if (res.status === "failed" || res.status === "cancelled") {
          setPaymentFailure(res.message || "Payment failed or cancelled.");
          setSubmitting(false);
          setPaymentPollingRef(null);
        }
      } catch (err) {
        console.error("Polling error", err);
        setPaymentFailure("Payment status could not be determined. Please try again.");
        setSubmitting(false);
        setPaymentPollingRef(null);
      }
    };

    // start polling immediately and then every 1.2s
    poll();
    pollingIntervalRef.current = setInterval(poll, 1200);

    return () => {
      cancelled = true;
      if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
    };
  }, [
    paymentPollingRef,
    addToast,
    delivery,
    form,
    items,
    navigate,
    paymentForm.phone,
    paymentMethod,
    refresh,
    subtotal,
    total,
  ]);

  // Helper to clear polling and return to payment form
  const cancelPolling = () => {
    if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
    setPaymentPollingRef(null);
    setSubmitting(false);
  };

  // Provider detection helper
  const detectProvider = (rawPhone) => {
    if (!rawPhone) return null;
    const phone = String(rawPhone).replace(/[^\d]/g, "");
    const normalized = phone.replace(/^(?:\+|00)?237/, "");
    const prefix = normalized.slice(0, 3);
    // 3. Complete Official Regulatory Prefix Matrices
  const MTN = [
    "650", "651", "652", "653", "654", 
    "670", "671", "672", "673", "674", "675", "676", "677", "678", "679", 
    "680", "681", "682", "683"
  ];
  
  const ORANGE = [
    "640",
    "655", "656", "657", "658", "659", 
    "685", "686", "687", "688", "689", 
    "690", "691", "692", "693", "694", "695", "696", "697", "698", "699"
  ];
    if (MTN.includes(prefix)) return { id: "mtn", label: "MTN Mobile Money", logo: MTNLogo };
    if (ORANGE.includes(prefix)) return { id: "orange", label: "Orange Money", logo: OrangeLogo };
    return { id: "unknown", label: "Unknown Mobile Network", logo: null };
  };

  if (authLoading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading session...</div>;
  }

  // Waiting / polling screen while a payment is pending
  if (paymentPollingRef) {
    const phoneToShow = (paymentForm.phone || form.phone || "").trim();
    const provider = detectProvider(paymentForm.phone || form.phone || "");
    const logo = provider?.logo;
    const label = provider?.label || "Mobile Money";

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-lg p-8 text-center">
          <div className="flex items-center justify-center mb-4">
            {logo ? (
              <img src={logo} alt={label} className="w-20 h-20 object-contain" />
            ) : (
              <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold">{label.split(" ")[0]}</div>
            )}
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">{label}</h2>
          <p className="text-slate-600 mb-4">Payment Request Sent</p>
          <p className="text-slate-700 font-semibold">{phoneToShow || "–"}</p>
          <p className="text-sm text-slate-500 mt-4">Please unlock your phone and enter your Mobile Money PIN.</p>

          <div className="mt-6 flex items-center justify-center">
            <Loader2 className="animate-spin text-emerald-600" size={36} />
          </div>

          <div className="mt-6">
            <p className="text-sm text-slate-600">Waiting for confirmation...</p>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => cancelPolling()}
              className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50"
            >
              Cancel payment
            </button>
          </div>
        </div>
      </div>
    );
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
              <DeliveryStep form={form} errors={errors} onChange={handleChange} disabled={submitting || !!paymentPollingRef} />
            )}
            {stepper.current.id === "payment" && (
              <PaymentStep
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
                form={form}
                paymentForm={paymentForm}
                paymentErrors={paymentErrors}
                onPaymentChange={handlePaymentChange}
                paymentFailure={paymentFailure}
                items={items}
                subtotal={subtotal}
                delivery={delivery}
                total={total}
                submitting={submitting || !!paymentPollingRef}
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

          <div className="space-y-6 sticky top-24 h-fit">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 top-24">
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
                  <span>Standard Delivery</span>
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
                <ShieldCheck className="text-emerald-600 shrink-0 mt-0.5" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Safe payments</h3>
                  <p className="text-slate-500 text-xs mt-1 leading-5">All transactions are protected.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Truck className="text-emerald-600 shrink-0 mt-0.5" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Fast delivery</h3>
                  <p className="text-slate-500 text-xs mt-1 leading-5">Delivered directly to your location.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CreditCard className="text-emerald-600 shrink-0 mt-0.5" size={22} />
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
          <span>Standard Delivery (Douala)</span>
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

function DeliveryStep({ form, errors, onChange, disabled = false }) {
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
          disabled={disabled}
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
            disabled={disabled}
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
            disabled={disabled}
            placeholder="Landmark, gate code, preferred delivery time..."
            className="w-full border border-slate-200 rounded-2xl pl-12 pr-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 resize-none transition"
          />
        </div>
      </div>
    </div>
  );
}

function PaymentStep({ paymentMethod, setPaymentMethod, form, paymentForm, paymentErrors, onPaymentChange, paymentFailure, items, subtotal, delivery, total, submitting, onSubmit }) {
  const methods = [
    { id: "card", label: "Credit / Debit card", icon: CreditCard },
    { id: "mobile", label: "Mobile money", icon: Wallet },
  ];

  const selectedMethod = methods.find((method) => method.id === paymentMethod) ?? methods[0];
  const SelectedIcon = selectedMethod.icon;

  const statusLabel = submitting
    ? paymentMethod === "card"
      ? "Processing payment..."
      : "Waiting for confirmation... Check your phone."
    : null;

  const paymentHint = paymentMethod === "card"
    ? "Enter your card details to pay securely."
    : "A payment request will be sent to the selected phone number.";

  const methodSubtitle = paymentMethod === "card"
    ? "Complete card details below."
    : `A payment request will be sent to ${paymentForm.phone || form.phone || "your phone number"}.`;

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

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-6">
        <p className="text-sm text-slate-600 mb-4">{methodSubtitle}</p>
        {paymentMethod === "mobile" ? (
          <Field
            icon={Phone}
            label="Payment phone number"
            name="phone"
            value={paymentForm.phone}
            onChange={onPaymentChange}
            placeholder="+237 6XX XXX XXX"
            required
            error={paymentErrors.phone}
            disabled={submitting}
          />
        ) : (
          <div className="space-y-4">
            <Field
              icon={User}
              label="Card holder name"
              name="cardHolder"
              value={paymentForm.cardHolder}
              onChange={onPaymentChange}
              placeholder="John Doe"
              required
              error={paymentErrors.cardHolder}
              disabled={submitting}
            />
            <Field
              icon={CreditCard}
              label="Card number"
              name="cardNumber"
              value={paymentForm.cardNumber}
              onChange={onPaymentChange}
              placeholder="1234 5678 9012 3456"
              required
              error={paymentErrors.cardNumber}
              disabled={submitting}
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                icon={CalendarClock}
                label="Expiry date"
                name="expiry"
                value={paymentForm.expiry}
                onChange={onPaymentChange}
                placeholder="MM/YY"
                required
                error={paymentErrors.expiry}
                disabled={submitting}
              />
              <Field
                icon={Lock}
                label="CVV"
                name="cvv"
                value={paymentForm.cvv}
                onChange={onPaymentChange}
                placeholder="123"
                required
                error={paymentErrors.cvv}
                disabled={submitting}
              />
            </div>
          </div>
        )}
        {paymentFailure && (
          <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {paymentFailure}
          </div>
        )}
      </div>

      <div className="bg-slate-50 rounded-2xl p-5 space-y-3 mb-6">
        <h3 className="font-bold text-slate-900">Final summary</h3>
        <div className="flex justify-between text-sm text-slate-600">
          <span>{items.length} {items.length === 1 ? "item" : "items"}</span>
          <span className="font-semibold">FCFA {subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm text-slate-600">
          <span>Standard Delivery (Douala)</span>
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

      <div className="text-sm text-slate-600 mb-4">
        {paymentHint}
      </div>
      <button
        type="button"
        onClick={onSubmit}
        disabled={submitting}
        className="w-full flex justify-center items-center gap-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white py-5 rounded-2xl font-bold text-lg transition"
      >
        {submitting ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            {statusLabel}
          </>
        ) : (
          <>
            <SelectedIcon size={22} />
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
        className={`${large ? "w-20 h-20" : "w-14 h-14"} rounded-xl object-cover bg-slate-100 shrink-0`}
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
