import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ currentPage = 1, totalPages = 1, onPageChange, siblingCount = 1 }) {
  if (totalPages <= 1) return null;

  const range = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const pages = () => {
    const total = totalPages;
    const current = currentPage;
    const left = Math.max(2, current - siblingCount);
    const right = Math.min(total - 1, current + siblingCount);
    const items = [1];

    if (left > 2) items.push("...");
    items.push(...range(left, right));
    if (right < total - 1) items.push("...");
    if (total > 1) items.push(total);

    return items;
  };

  const buttonClass =
    "w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-200";

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className={`${buttonClass} border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed`}
        aria-label="Previous page"
      >
        <ChevronLeft size={18} />
      </button>

      {pages().map((page, idx) =>
        page === "..." ? (
          <span key={`ellipsis-${idx}`} className="text-slate-400 px-1">
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`${buttonClass} ${
              currentPage === page
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
            aria-label={`Page ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className={`${buttonClass} border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed`}
        aria-label="Next page"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
