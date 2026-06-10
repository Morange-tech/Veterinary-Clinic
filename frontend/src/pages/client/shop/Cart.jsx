import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

import {
  getCart,
  removeFromCart,
} from "../../api/cartApi";

export default function Cart() {
  const [cartItems, setCartItems] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const data = await getCart();

      setCartItems(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (
    id
  ) => {
    try {
      await removeFromCart(id);

      setCartItems((prev) =>
        prev.filter(
          (item) => item.id !== id
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const total = cartItems.reduce(
    (sum, item) =>
      sum +
      item.price * item.quantity,
    0
  );

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold mb-8">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl border p-10 text-center">
            <h2 className="text-2xl font-semibold">
              Your cart is empty
            </h2>

            <Link
              to="/shop"
              className="
                inline-block
                mt-6
                bg-emerald-600
                hover:bg-emerald-700
                text-white
                px-6
                py-3
                rounded-xl
              "
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">

            {/* ITEMS */}

            <div className="lg:col-span-2 space-y-5">

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="
                    bg-white
                    rounded-3xl
                    border
                    p-5
                    flex
                    gap-5
                  "
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="
                      w-32
                      h-32
                      rounded-2xl
                      object-cover
                    "
                  />

                  <div className="flex-1">

                    <h3 className="font-bold text-lg">
                      {item.name}
                    </h3>

                    <p className="text-emerald-600 font-semibold mt-2">
                      FCFA {item.price}
                    </p>

                    <p className="text-slate-500 mt-2">
                      Qty: {item.quantity}
                    </p>

                  </div>

                  <button
                    onClick={() =>
                      handleRemove(
                        item.id
                      )
                    }
                  >
                    <Trash2 className="text-red-500" />
                  </button>

                </div>
              ))}

            </div>

            {/* SUMMARY */}

            <div>

              <div
                className="
                  bg-white
                  rounded-3xl
                  border
                  p-6
                  sticky
                  top-24
                "
              >
                <h2 className="text-2xl font-bold mb-6">
                  Order Summary
                </h2>

                <div className="flex justify-between mb-4">
                  <span>Total</span>

                  <span className="font-bold">
                    FCFA {total}
                  </span>
                </div>

                <Link
                  to="/checkout"
                  className="
                    block
                    text-center
                    bg-emerald-600
                    hover:bg-emerald-700
                    text-white
                    py-4
                    rounded-2xl
                    mt-6
                  "
                >
                  Proceed to Checkout
                </Link>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}