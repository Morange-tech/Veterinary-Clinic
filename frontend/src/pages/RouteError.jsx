import { useRouteError, useNavigate } from "react-router-dom";
import { AlertTriangle, Home, ArrowLeft, RefreshCw } from "lucide-react";

export default function RouteError() {
  const error = useRouteError();
  const navigate = useNavigate();

  const status = error?.status || 500;
  const title = error?.statusText || "Unexpected error";
  const message =
    error?.data?.message ||
    error?.message ||
    "Something went wrong while loading this page.";

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-slate-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full text-center">
        <div className="relative mx-auto mb-8 w-24 h-24">
          <div className="absolute inset-0 rounded-full bg-red-100 animate-pulse" />
          <div className="relative z-10 w-full h-full rounded-full bg-white border border-red-100 shadow-lg flex items-center justify-center">
            <AlertTriangle className="text-red-500" size={40} strokeWidth={1.5} />
          </div>
        </div>

        <h1 className="text-7xl font-black text-slate-900 tracking-tight mb-2">
          {status}
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          {title}
        </h2>
        <p className="text-slate-500 text-lg leading-relaxed mb-8 max-w-md mx-auto">
          {message}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all duration-200"
          >
            <Home size={18} />
            Back to home
          </button>

          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
          >
            <ArrowLeft size={18} />
            Go back
          </button>

          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-red-200 bg-white text-red-600 font-semibold hover:bg-red-50 transition-all duration-200"
          >
            <RefreshCw size={18} />
            Retry
          </button>
        </div>
      </div>
    </div>
  );
}
