import { useEffect, useState } from "react";

import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";

import ProductStats from "../../components/clinic/products/ProductStats";

import ProductFilters from "../../components/clinic/products/ProductFilters";

import ProductCard from "../../components/clinic/products/ProductCard";

import ProductFormModal from "../../components/clinic/products/ProductFormModal";

import { getProducts, deleteProduct } from "../../api/clinic/productApi";

export default function ProductsManagement() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [modalOpen,setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [category, setCategory] = useState("");
  const [stockFilter, setStockFilter] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts =
    async () => {
      const data =
        await getProducts();

      setProducts(data);
    };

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
      console.log(productData);

      // later
      // if (selectedProduct)
      //   await updateProduct(selectedProduct.id, productData);
      // else
      //   await createProduct(productData);

      setModalOpen(false);
      setSelectedProduct(null);

      loadProducts();
    };

    const handleEdit = (product) => {
      setSelectedProduct(product);
      setModalOpen(true);
    };

    const handleDelete = async (id) => {
      if (!window.confirm("Delete product?"))
        return;

      await deleteProduct(id);

      loadProducts();
    };

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Products
        </h1>

        <p className="text-slate-500">
          Manage clinic inventory
        </p>
      </div>

      <div className="space-y-6">
        <ProductStats
          products={products}
        />

        <div className="flex justify-end">
          <button
            onClick={() => {
              setSelectedProduct(null);
              setModalOpen(true);
            }}
            className="
            bg-emerald-600
            text-white
            px-5 py-3
            rounded-xl
          "
          >
            Add Product
          </button>
        </div>

        <ProductFilters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          stockFilter={stockFilter}
          setStockFilter={setStockFilter}
        />

        <div
          className="
          grid
          md:grid-cols-2
          xl:grid-cols-3
          gap-6
        "
        >
          {filtered.map(
            (product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={() => handleEdit(product)}
                onDelete={() => handleDelete(product.id)}
              />
            )
          )}
        </div>
      </div>

      <ProductFormModal
        isOpen={modalOpen}
        product={selectedProduct}
        onClose={() => {
          setModalOpen(false);
          setSelectedProduct(null);
        }}
        onSubmit={handleSave}
      />
    </DashboardLayout>
  );
}