import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumbs({ items = [] }) {
  const all = [{ label: "Home", href: "/" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
        {all.map((item, idx) => {
          const isLast = idx === all.length - 1;
          return (
            <li key={idx} className="flex items-center gap-2">
              {idx > 0 && <ChevronRight size={16} className="text-slate-300" />}
              {isLast ? (
                <span className="font-medium text-slate-800 truncate max-w-[200px] sm:max-w-xs">
                  {idx === 0 && <Home size={14} className="inline mr-1 -mt-0.5" />}
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.href}
                  className="flex items-center hover:text-emerald-600 transition-colors"
                >
                  {idx === 0 && <Home size={14} className="inline mr-1 -mt-0.5" />}
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
