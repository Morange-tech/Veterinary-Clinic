import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Package, Search, ShoppingCart, Filter, Grid3X3, List, Plus } from "lucide-react";

import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";
import AgGridPanel from "../../components/admin/clinics/AgGridPanel";
import AddProductModal from "../../components/admin/products/AddProductModal";
import { getProductsWithClinics } from "../../api/admin/productsApi";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 group">
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 text-slate-700 shadow-sm">
          {product.category}
        </span>
      </div>
      <div className="p-4">
        <p className="text-xs text-slate-500 font-medium mb-1">{product.company}</p>
        <h3 className="font-semibold text-slate-900 text-sm mb-2 line-clamp-2 min-h-[2.5rem]">{product.name}</h3>
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-bold text-teal-700">{product.price.toLocaleString("en-US")} FCFA</span>
          <span className="text-xs text-slate-500">{product.stock} in stock</span>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="text-xs text-slate-500 truncate max-w-[120px]">{product.clinicName}</span>
          <button className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 px-3 py-1.5 rounded-lg transition-colors">
            <ShoppingCart size={14} strokeWidth={2} />
            View
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("action") === "add") {
      setIsAddModalOpen(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProductsWithClinics();
        setProducts(data);
      } catch (err) {
        setError(err.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const categories = useMemo(() => {
    const all = ["All", ...new Set(products.map((p) => p.category))];
    return all;
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.clinicName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const columnDefs = useMemo(
    () => [
      {
        field: "image",
        headerName: "",
        flex: 0.5,
        minWidth: 70,
        sortable: false,
        filter: false,
        cellRenderer: ({ value }) => (
          <img src={value} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
        ),
      },
      {
        field: "name",
        headerName: "Product",
        flex: 1.5,
        minWidth: 160,
        cellClass: "font-semibold text-slate-900",
      },
      {
        field: "company",
        headerName: "Company",
        flex: 1.2,
        minWidth: 140,
        cellClass: "text-slate-600",
      },
      {
        field: "category",
        headerName: "Category",
        flex: 0.9,
        minWidth: 100,
        cellRenderer: ({ value }) => (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-100 text-teal-700">
            {value}
          </span>
        ),
      },
      {
        field: "clinicName",
        headerName: "Clinic",
        flex: 1.2,
        minWidth: 140,
        cellClass: "text-slate-700",
      },
      {
        field: "stock",
        headerName: "Stock",
        flex: 0.7,
        minWidth: 80,
        cellClass: "text-slate-600",
      },
      {
        field: "price",
        headerName: "Price",
        flex: 0.9,
        minWidth: 110,
        valueFormatter: (params) => `${params.value.toLocaleString("en-US")} FCFA`,
        cellClass: "font-semibold text-teal-700",
      },
    ],
    []
  );

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex items-center gap-3 text-slate-500">
            <div className="w-5 h-5 border-2 border-slate-300 border-t-teal-600 rounded-full animate-spin" />
            <span className="text-sm font-medium">Loading products...</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="rounded-xl bg-red-50 border border-red-100 p-5 text-sm text-red-700">{error}</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="w-full overflow-x-hidden">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
              <div className="p-2 rounded-xl bg-teal-100 text-teal-700">
                <Package size={24} strokeWidth={2} />
              </div>
              Products
            </h1>
            <p className="text-slate-500 text-sm mt-1">Browse all products from every clinic.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-white text-sm font-medium hover:bg-amber-600 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <Plus size={18} strokeWidth={2} />
              Add Product
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-xl border transition-colors ${
                viewMode === "grid" ? "bg-teal-600 text-white border-teal-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              <Grid3X3 size={18} strokeWidth={2} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-xl border transition-colors ${
                viewMode === "list" ? "bg-teal-600 text-white border-teal-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              <List size={18} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search size={18} strokeWidth={2} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search products, companies, or clinics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            <Filter size={16} strokeWidth={2} className="text-slate-400 shrink-0" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? "bg-teal-600 text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <AgGridPanel height={520} rowData={filteredProducts} columnDefs={columnDefs} />
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 rounded-2xl border border-slate-100 bg-white">
            <Package size={48} strokeWidth={2} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500 font-medium">No products found</p>
            <p className="text-slate-400 text-sm">Try adjusting your search or filter</p>
          </div>
        )}
        <AddProductModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddProduct}
        />
      </div>
    </DashboardLayout>
  );
}
