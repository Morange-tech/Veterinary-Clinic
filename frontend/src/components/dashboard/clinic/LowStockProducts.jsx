import { Package, AlertTriangle, Package2 } from "lucide-react";
export default function LowStockProducts({ products = [] }) {
  const getStockStatus = (stock) => {
    if (stock === 0) return { color: "bg-red-50 text-red-700", label: "Out of Stock", icon: AlertTriangle };
    if (stock <= 3) return { color: "bg-orange-50 text-orange-700", label: "Critical", icon: AlertTriangle };
    return { color: "bg-amber-50 text-amber-700", label: "Low", icon: AlertTriangle };
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 h-full shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200">
      <div className="flex items-center gap-2 mb-5">
        <div className="p-2 rounded-lg bg-orange-100 text-orange-600">
          <Package2 size={20} strokeWidth={2} />
        </div>
        <h2 className="text-lg font-semibold text-slate-900">Low Stock Products</h2>
      </div>

      {products.length === 0 ? (
        <div className="py-10 text-center">
          <Package size={32} className="mx-auto text-slate-300 mb-3" strokeWidth={1.5} />
          <p className="text-slate-500 font-medium text-sm">All products are well stocked</p>
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((product) => {
            const status = getStockStatus(product.stock);
            const Icon = status.icon;
            return (
              <div
                key={product.id}
                className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-red-50 transition-all duration-200 border border-slate-100 group"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 truncate">{product.name}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${status.color}`}>
                  <Icon size={14} strokeWidth={2.5} />
                  {product.stock} units
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}