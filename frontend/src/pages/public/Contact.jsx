import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock3, 
  Send,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { useState } from "react";
import { sendFeedback } from "../../api/contactApi";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validations de sécurité Frontend de base
    if (!formData.name.trim()) return setError("Please enter your name.");
    if (!formData.email.trim()) return setError("Please enter your email.");
    if (!formData.message.trim()) return setError("Please write a message.");

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      // 🟢 TRANSMISSION DU PAYLOAD STRICT POUR LE FUTUR BACKEND
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim() || "No Subject",
        message: formData.message.trim(),
      };

      await sendFeedback(payload);
      
      setSuccess("Your message has been sent successfully. We will reply soon.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white animate-fadeIn">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Contact Us
          </h1>
          <p className="mt-4 text-base md:text-lg text-emerald-50 max-w-xl mx-auto font-medium">
            We are here to help with your veterinary and pet care needs.
          </p>
        </div>
      </section>

      {/* BODY CARDS GRID */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-10">

          {/* CONTACT INFO CARD */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200/60 p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8">
              Get In Touch
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">Phone</h3>
                  <p className="text-slate-600 text-sm mt-0.5">+237 699 123 456</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600 shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">Email</h3>
                  <p className="text-slate-600 text-sm mt-0.5">support@vetcare.cm</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">Address</h3>
                  <p className="text-slate-600 text-sm mt-0.5">Douala, Cameroon</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600 shrink-0">
                  <Clock3 size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">Working Hours</h3>
                  <p className="text-slate-600 text-sm mt-0.5">Everyday</p>
                  <p className="text-emerald-600 text-xs font-bold uppercase tracking-wider mt-1 bg-emerald-50 inline-block px-2.5 py-0.5 rounded-full">
                    24 / 7 Emergency Open
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* MESSAGE SUBMISSION FORM CARD */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200/60 p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8">
              Send a Message
            </h2>

            {/* ALERT BOXES FOR RESPONSIVE UX/UI */}
            {error && (
              <div className="mb-5 flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 text-sm animate-headShake">
                <AlertCircle size={18} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="mb-5 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 text-sm">
                <CheckCircle size={18} className="shrink-0" />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                required
                type="text"
                placeholder="Full Name"
                disabled={submitting}
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-slate-50 transition"
              />

              <input
                required
                type="email"
                placeholder="Email Address"
                disabled={submitting}
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-slate-50 transition"
              />

              <input
                type="text"
                placeholder="Subject"
                disabled={submitting}
                value={formData.subject}
                onChange={(e) => handleChange("subject", e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-slate-50 transition"
              />

              <textarea
                required
                rows="5"
                placeholder="Your message details..."
                disabled={submitting}
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-slate-50 transition resize-none"
              />

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white px-6 py-3 rounded-xl font-semibold shadow-xs hover:shadow-md transition cursor-pointer"
                >
                  <Send size={16} />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}