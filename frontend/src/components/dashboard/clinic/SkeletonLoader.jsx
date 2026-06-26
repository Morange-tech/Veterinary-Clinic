export default function SkeletonLoader() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="space-y-3 mb-8">
        <div className="h-8 bg-slate-200 rounded-lg w-48" />
        <div className="h-4 bg-slate-100 rounded-lg w-96" />
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-3">
                <div className="h-3 bg-slate-200 rounded w-32" />
                <div className="h-7 bg-slate-300 rounded w-20" />
              </div>
              <div className="w-12 h-12 bg-slate-200 rounded-xl" />
            </div>
          </div>
        ))}
      </div>

      {/* Large Card Skeleton */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <div className="h-5 bg-slate-200 rounded w-48 mb-6" />
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 bg-slate-100 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}