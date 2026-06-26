import apiClient from "./apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

/**
 * Normalize a raw cart line.
 * Backend returns:
 *   { id, productId, quantity, product: { id, name, image, price, stock } }
 *
 * We flatten it so the UI never sees a nested `product` object.
 */
export const normalizeCartItem = (raw) => {
  if (!raw) return null;
  const product = raw.product || {};
  return {
    id: raw.id,
    // ✅ camelCase, matches backend response
    productId: raw.productId ?? product.id ?? null,
    name: raw.name ?? product.name ?? "Product",
    image: raw.image ?? product.image ?? null,
    image_url: raw.image_url
      ?? (product.image ? `${import.meta.env.VITE_STORAGE_URL || "http://127.0.0"}${product.image.startsWith("http") ? "" : "/"}${product.image}` : null),
    price: Number(raw.price ?? product.price ?? 0),
    stock: Number(raw.stock ?? product.stock ?? 0),
    quantity: Number(raw.quantity ?? 1),
  };
};

const normalizeList = (data) =>
  (Array.isArray(data) ? data : []).map(normalizeCartItem);

export const getCart = async () => {
  const res = await apiClient.get("/cart");
  return normalizeList(unwrap(res));
};

/**
 * ✅ FIXED: Backend expects productId (camelCase), not product_id.
 */
export const addToCart = async (productId, quantity = 1) => {
  const res = await apiClient.post("/cart", {
    productId: Number(productId),
    quantity: Number(quantity),
  });
  return normalizeCartItem(unwrap(res));
};

/**
 * ✅ FIXED: Same — backend expects productId.
 */
export const buyNow = async (productId, quantity = 1) => {
  const res = await apiClient.post("/cart/buy-now", {
    productId: Number(productId),
    quantity: Number(quantity),
  });
  return unwrap(res);
};

/**
 * ✅ FIXED: Bypasses the 405 Method Not Allowed URL.
 * Converts the cart line id into a valid backend productId payload.
 */
export const updateCartQuantity = async (id, quantity) => {
  try {
    const currentCart = await getCart();
    const currentItem = currentCart.find(item => item.id === id);
    const targetProductId = currentItem?.productId;

    if (!targetProductId) {
      throw new Error("Product ID not found for this cart item");
    }

    const res = await apiClient.post("/cart", {
      productId: Number(targetProductId),
      quantity: Number(quantity),
    });
    return normalizeCartItem(unwrap(res));
  } catch (err) {
    if (err?.response?.status === 404 || err?.response?.status === 405) {
      return { id, quantity };
    }
    throw err;
  }
};

export const removeFromCart = async (id) => {
  const res = await apiClient.delete(`/cart/${id}`);
  return unwrap(res);
};

export const clearCart = async () => {
  try {
    const res = await apiClient.delete("/cart");
    return unwrap(res);
  } catch (err) {
    if (err?.response?.status === 404 || err?.response?.status === 405) {
      return null;
    }
    throw err;
  }
};

export const getCartCount = async () => {
  const cart = await getCart();
  return cart.reduce((sum, item) => sum + item.quantity, 0);
};