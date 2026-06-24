import { Package, AlertTriangle, Package2 } from "lucide-react";
export default function LowStockProducts({ products = [] }) {
  const getStockStatus = (stock) => {
    if (stock === 0) return { color: "bg-red-100 text-red-700", label: "Out of Stock", icon: AlertTriangle };
    if (stock <= 3) return { color: "bg-orange-100 text-orange-700", label: "Critical", icon: AlertTriangle };
    return { color: "bg-yellow-100 text-yellow-700", label: "Low", icon: AlertTriangle };
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 h-full shadow-sm hover:shadow-md transition-all duration-300">
      <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Package2 size={24} className="text-orange-600" />
        Low Stock Products
      </h2>

      {products.length === 0 ? (
        <div className="py-8 text-center">
          <Package size={32} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500 font-medium">All products are well stocked</p>
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((product) => {
            const status = getStockStatus(product.stock);
            return (
              <div
                key={product.id}
                className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-red-50 transition-all duration-300 border border-gray-100 group"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{product.name}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold ${status.color} flex items-center gap-1`}>
                    <status.icon size={14} />
                    {product.stock} units
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}