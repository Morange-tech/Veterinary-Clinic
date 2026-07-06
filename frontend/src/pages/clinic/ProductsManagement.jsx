import { useEffect, useState } from "react";

import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";

import ProductStats from "../../components/clinic/products/ProductStats";

import ProductFilters from "../../components/clinic/products/ProductFilters";

import ProductCard from "../../components/clinic/products/ProductCard";

import ProductFormModal from "../../components/clinic/products/ProductFormModal";

import { getProducts, createProduct, updateProduct, deleteProduct } from "../../api/clinic/productApi";
import { useToast } from "../../components/ui/ToastProvider";
import ConfirmDialog from "../../components/ui/ConfirmDialog";

export default function ProductsManagement() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [modalOpen,setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [category, setCategory] = useState("");
  const [stockFilter, setStockFilter] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const { addToast } = useToast();

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    let cancelled = false;
    const fetchProducts = async () => {
      const data = await getProducts();
      if (!cancelled) setProducts(data);
    };
    fetchProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = products.filter(
    (product) => {

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        !category ||
        product.category ===
          category;

      const matchesStock =
        !stockFilter ||
        (stockFilter ===
          "available" &&
          product.stock > 5) ||
        (stockFilter ===
          "low" &&
          product.stock > 0 &&
          product.stock <= 5) ||
        (stockFilter ===
          "out" &&
          product.stock === 0);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStock
      );
    }
  );

    const handleSave = async (productData) => {
      if (selectedProduct) {
        await updateProduct(selectedProduct.id, productData);
      } else {
        await createProduct(productData);
      }

      setModalOpen(false);
      setSelectedProduct(null);

      loadProducts();
    };

    const handleEdit = (product) => {
      setSelectedProduct(product);
      setModalOpen(true);
    };

    const handleDelete = async (id) => {
      setDeleteId(id);
    };

    const confirmDelete = async () => {
      if (!deleteId) return;
      try {
        await deleteProduct(deleteId);
        addToast("Product deleted successfully.", "success");
      } catch {
        addToast("Unable to delete product. Please try again.", "error");
      } finally {
        setDeleteId(null);
        loadProducts();
      }
    };

  return (
    <DashboardLayout>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Products</h1>
          <p className="text-slate-500 mt-1">Manage clinic inventory</p>
        </div>

        <button
          onClick={() => {
            setSelectedProduct(null);
            setModalOpen(true);
          }}
          className="self-start flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-medium shadow-sm shadow-emerald-200 active:scale-[0.98] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          <span>+</span>
          Add Product
        </button>
      </div>

      <div className="space-y-6">
        <ProductStats products={products} />

        <ProductFilters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          stockFilter={stockFilter}
          setStockFilter={setStockFilter}
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.length === 0 ? (
            <div className="col-span-full py-12 text-center bg-white rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-slate-500 font-medium text-sm">No products found</p>
              <p className="text-slate-400 text-xs mt-1">Try adjusting your filters</p>
            </div>
          ) : (
            filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={() => handleEdit(product)}
                onDelete={() => handleDelete(product.id)}
              />
            ))
          )}
        </div>
      </div>

      <ProductFormModal
        key={selectedProduct ? `product-${selectedProduct.id}` : "new-product"}
        isOpen={modalOpen}
        product={selectedProduct}
        onClose={() => {
          setModalOpen(false);
          setSelectedProduct(null);
        }}
        onSubmit={handleSave}
      />

      <ConfirmDialog
        open={!!deleteId}
        title="Delete product?"
        message="This product will be permanently removed from your clinic inventory."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </DashboardLayout>
  );
}