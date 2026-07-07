//shopApi.js
import apiClient from "./apiClient";

const STORAGE_URL = (
  import.meta.env.VITE_STORAGE_URL
).replace(/\/+$/, "");

export const buildImageUrl = (image) => {
  if (!image) return "/images/pet-placeholder.jpg"; 
  if (typeof image !== "string") return "/images/pet-placeholder.jpg";
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  if (image.startsWith("/")) return image;
  
  // 🟢 FUTURE-PROOF LOGIC:
  // If the path already has "products/", use it directly. 
  // If it's just a raw filename (like your current mock data), automatically insert "products/".
  const cleanPath = image.startsWith("products/") ? image : `products/${image}`;
  
  return `${STORAGE_URL}/${cleanPath}`;
};

export const normalizeProduct = (raw) => {
  if (!raw) return null;
  const image = raw.image || raw.image_url || null;
  return {
    id: raw.id,
    category_id: raw.category_id ?? raw.category?.id ?? null,
    category: raw.category
      ? { id: raw.category.id, name: raw.category.name }
      : null,
    name: raw.name || "Unnamed product",
    description: raw.description || "",
    ingredients: raw.ingredients || null,
    usage: raw.usage || null,
    weight: raw.weight || null,
    brand: raw.brand || null,
    rating: raw.rating ?? null,
    price: Number(raw.price ?? 0),
    stock: Number(raw.stock ?? 0),
    image,
    image_url: buildImageUrl(image),
    relatedProducts: Array.isArray(raw.relatedProducts)
      ? raw.relatedProducts
      : Array.isArray(raw.related_products)
      ? raw.related_products
      : [],
    created_at: raw.created_at || null,
    updated_at: raw.updated_at || null,
  };
};

export const normalizeCategory = (raw) => {
  if (!raw) return null;
  return {
    id: raw.id,
    name: raw.name || "Category",
    description: raw.description || "",
  };
};

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const getProducts = async (params = {}) => {
  const cleanParams = {};
  if (params.search) cleanParams.search = params.search;
  if (params.category && params.category !== "all")
    cleanParams.category = params.category;
  if (params.sort) cleanParams.sort = params.sort;

  const res = await apiClient.get("/products", { params: cleanParams });
  const data = unwrap(res);
  return (Array.isArray(data) ? data : []).map(normalizeProduct);
};

export const getProduct = async (id) => {
  const res = await apiClient.get(`/products/${id}`);
  return normalizeProduct(unwrap(res));
};

export const getRelatedProducts = async (id) => {
  try {
    const res = await apiClient.get(`/products/${id}/related`);
    const data = unwrap(res);
    return (Array.isArray(data) ? data : []).map(normalizeProduct);
  } catch {
    return [];
  }
};

export const getCategories = async () => {
  const res = await apiClient.get("/categories");
  const data = unwrap(res);
  return (Array.isArray(data) ? data : []).map(normalizeCategory);
};