import { Check } from "lucide-react";

export default function SuccessAnimation({ size = 80, className = "" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="absolute inset-0 rounded-full bg-emerald-400/20 animate-ping" />
      <div className="absolute inset-0 rounded-full bg-emerald-400/10 animate-pulse" />
      <div className="relative z-10 rounded-full bg-emerald-100 flex items-center justify-center shadow-lg shadow-emerald-200/50 animate-in zoom-in duration-500">
        <div
          className="flex items-center justify-center text-emerald-600"
          style={{ width: size, height: size }}
        >
          <Check size={size * 0.5} strokeWidth={3} />
        </div>
      </div>
    </div>
  );
}
