import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import * as cartApi from "../api/cartApi";
import { useToast } from "./ToastContext";

const CartContext = createContext(null);

const DELIVERY_FEE = 2500; // Calqué sur les frais de livraison de la base de données.

export const CartProvider = ({ children }) => {
  const toast = useToast();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Synchronisation globale avec le serveur
  const refresh = useCallback(async () => {
    // 🟢 CONDITION DE SÉCURITÉ : Bloque la requête si aucun token n'existe localement
    const token = localStorage.getItem("auth_token");
    if (!token) {
      setItems([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await cartApi.getCart();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load cart", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Déclenche le rafraîchissement au montage de l'application
  useEffect(() => {
    refresh();
  }, [refresh]);

  // ---- Mutations Optimistes (Mise à jour immédiate de l'UI) --------------

  const addItem = useCallback(
    async (product, quantity = 1) => {
      const productId = product.id ?? product.productId;
      if (!productId) return;

      const prev = items;
      const existing = prev.find((i) => i.productId === productId);

      let next;
      if (existing) {
        next = prev.map((i) =>
          i.productId === productId
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      } else {
        next = [
          ...prev,
          {
            id: `optimistic-${Date.now()}`,
            productId,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            image_url: product.image_url,
            stock: product.stock ?? 0,
            quantity,
          },
        ];
      }
      setItems(next);

      try {
        await cartApi.addToCart(productId, quantity);
        await refresh(); // Synchronisation finale (IDs réels du serveur)
      } catch (err) {
        setItems(prev); // Annulation en cas d'échec
        throw err;
      }
    },
    [items, refresh]
  );

  const updateQuantity = useCallback(
    async (id, quantity) => {
      if (quantity < 1) return;
      const prev = items;
      setItems((curr) =>
        curr.map((i) => (i.id === id ? { ...i, quantity } : i))
      );
      try {
        await cartApi.updateCartQuantity(id, quantity);
        toast.success("Cart updated");
      } catch (err) {
        setItems(prev);
        toast.error("Could not update quantity");
        throw err;
      }
    },
    [items, toast]
  );

  // ✅ Placé ici pour éviter l'erreur ReferenceError
  const removeItem = useCallback(
    async (id) => {
      const prev = items;
      setItems((curr) => curr.filter((i) => i.id !== id));
      try {
        await cartApi.removeFromCart(id);
        toast.success("Item removed");
      } catch (err) {
        setItems(prev);
        toast.error("Could not remove item");
        throw err;
      }
    },
    [items, toast]
  );

  const decrementQuantity = useCallback(
    async (id, currentQty) => {
      if (currentQty <= 1) {
        return removeItem(id);
      }
      return updateQuantity(id, currentQty - 1);
    },
    [updateQuantity, removeItem]
  );

  const clearAll = useCallback(async () => {
    const prev = items;
    setItems([]);
    try {
      await cartApi.clearCart();
      toast.success("Cart cleared");
    } catch (err) {
      setItems(prev);
      toast.error("Could not clear cart");
      throw err;
    }
  }, [items, toast]);

  // ---- Valeurs dérivées pour l'interface --------------------------------

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce(
    (sum, i) => sum + Number(i.price) * Number(i.quantity),
    0
  );
  const delivery = items.length > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  const value = useMemo(
    () => ({
      items,
      loading,
      refresh,
      addItem,
      updateQuantity,
      decrementQuantity,
      removeItem,
      clearAll,
      itemCount,
      subtotal,
      delivery,
      total,
    }),
    [
      items,
      loading,
      refresh,
      addItem,
      updateQuantity,
      decrementQuantity,
      removeItem,
      clearAll,
      itemCount,
      subtotal,
      delivery,
      total,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within <CartProvider>");
  }
  return ctx;
};
