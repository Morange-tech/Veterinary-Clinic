import { useNavigate } from "react-router-dom";
import { ArrowLeft, Home, AlertTriangle, Frown, ShieldAlert } from "lucide-react";

const config = {
  404: {
    icon: Frown,
    title: "Page not found",
    description: "Sorry, we couldn't find the page you're looking for. It may have been moved or no longer exists.",
    primary: { label: "Back to home", href: "/", icon: Home },
    secondary: { label: "Go back", icon: ArrowLeft },
  },
  403: {
    icon: ShieldAlert,
    title: "Access denied",
    description: "You don't have permission to access this page. Please contact an administrator if you think this is a mistake.",
    primary: { label: "Back to home", href: "/", icon: Home },
    secondary: { label: "Go back", icon: ArrowLeft },
  },
  500: {
    icon: AlertTriangle,
    title: "Something went wrong",
    description: "We're sorry, but an unexpected error occurred. Please try refreshing the page or come back later.",
    primary: { label: "Refresh page", icon: null, onClick: () => window.location.reload() },
    secondary: { label: "Go back", icon: ArrowLeft },
  },
};

export default function ErrorPage({ code = 404, title, description, children }) {
  const navigate = useNavigate();
  const c = config[code] || config[404];
  const Icon = c.icon;
  const PrimaryIcon = c.primary.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-slate-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full text-center">
        <div className="relative mx-auto mb-8 w-24 h-24">
          <div className="absolute inset-0 rounded-full bg-emerald-100 animate-pulse" />
          <div className="relative z-10 w-full h-full rounded-full bg-white border border-emerald-100 shadow-lg flex items-center justify-center">
            <Icon className="text-emerald-600" size={40} strokeWidth={1.5} />
          </div>
        </div>

        <h1 className="text-7xl font-black text-slate-900 tracking-tight mb-2">
          {code}
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          {title || c.title}
        </h2>
        <p className="text-slate-500 text-lg leading-relaxed mb-8 max-w-md mx-auto">
          {description || c.description}
        </p>

        {children}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={c.primary.onClick ? c.primary.onClick : () => navigate(c.primary.href)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all duration-200"
          >
            {PrimaryIcon && <PrimaryIcon size={18} />}
            {c.primary.label}
          </button>

          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
          >
            <c.secondary.icon size={18} />
            {c.secondary.label}
          </button>
        </div>
      </div>
    </div>
  );
}
