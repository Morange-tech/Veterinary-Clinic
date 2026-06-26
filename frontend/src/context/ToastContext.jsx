import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

let counter = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const handle = timers.current.get(id);
    if (handle) {
      clearTimeout(handle);
      timers.current.delete(id);
    }
  }, []);

  const show = useCallback(
    (message, type = "success", duration = 3000) => {
      counter += 1;
      const id = `toast-${Date.now()}-${counter}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      const handle = setTimeout(() => dismiss(id), duration);
      timers.current.set(id, handle);
      return id;
    },
    [dismiss]
  );

  const api = useMemo(
    () => ({
      show,
      success: (msg) => show(msg, "success"),
      error: (msg) => show(msg, "error"),
      info: (msg) => show(msg, "info"),
      dismiss,
    }),
    [show, dismiss]
  );

  const iconFor = (type) => {
    if (type === "error") return <XCircle size={20} className="text-red-600" />;
    if (type === "info") return <Info size={20} className="text-blue-600" />;
    return <CheckCircle2 size={20} className="text-emerald-600" />;
  };

  const stylesFor = (type) => {
    if (type === "error") return "bg-red-50 border-red-200 text-red-800";
    if (type === "info") return "bg-blue-50 border-blue-200 text-blue-800";
    return "bg-emerald-50 border-emerald-200 text-emerald-800";
  };

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        aria-live="polite"
        className="fixed top-20 right-6 z-[100] flex flex-col gap-3 w-[320px] max-w-[calc(100vw-3rem)] pointer-events-none"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-lg backdrop-blur transition-all ${stylesFor(
              t.type
            )}`}
            role="status"
          >
            <div className="mt-0.5">{iconFor(t.type)}</div>
            <p className="flex-1 text-sm font-medium leading-5">{t.message}</p>
            <button
              onClick={() => dismiss(t.id)}
              className="text-current/60 hover:text-current"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      show: () => {},
      success: () => {},
      error: () => {},
      info: () => {},
      dismiss: () => {},
    };
  }
  return ctx;
};