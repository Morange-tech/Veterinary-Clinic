import { useParams } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";

import { getProduct } from "../../../api/shopApi";
import { addToCart } from "../../../api/cartApi";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  const [quantity, setQuantity] =
    useState(1);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data =
          await getProduct(id);

        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart =
    async () => {
      try {
        await addToCart(
          product.id,
          quantity
        );

        alert(
          "Product added to cart"
        );
      } catch (error) {
        console.error(error);
      }
    };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        Product not found.
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid lg:grid-cols-2 gap-10">

          {/* IMAGE */}

          <div className="bg-white rounded-3xl border p-6">
            <img
              src={product.image}
              alt={product.name}
              className="
                w-full
                h-[500px]
                object-cover
                rounded-2xl
              "
            />
          </div>

          {/* INFO */}

          <div>

            <h1 className="text-4xl font-bold">
              {product.name}
            </h1>

            <p className="text-3xl font-bold text-emerald-600 mt-4">
              FCFA {product.price}
            </p>

            <div className="mt-4">
              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-xl">
                {product.stock} In Stock
              </span>
            </div>

            {/* QUANTITY */}

            <div className="mt-8">

              <p className="font-medium mb-3">
                Quantity
              </p>

              <div className="flex items-center gap-3">

                <button
                  onClick={() =>
                    setQuantity((prev) =>
                      Math.max(
                        1,
                        prev - 1
                      )
                    )
                  }
                  className="
                    w-10 h-10
                    rounded-xl
                    border
                  "
                >
                  -
                </button>

                <span className="font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((prev) =>
                      prev + 1
                    )
                  }
                  className="
                    w-10 h-10
                    rounded-xl
                    border
                  "
                >
                  +
                </button>

              </div>

            </div>

            {/* ADD TO CART */}

            <button
              onClick={
                handleAddToCart
              }
              className="
                mt-8
                flex
                items-center
                gap-2
                bg-emerald-600
                hover:bg-emerald-700
                text-white
                px-6
                py-4
                rounded-2xl
              "
            >
              <ShoppingCart size={20} />
              Add To Cart
            </button>

          </div>

        </div>

        {/* DESCRIPTION */}

        <div className="bg-white rounded-3xl border p-8 mt-10">

          <h2 className="text-2xl font-bold mb-4">
            Description
          </h2>

          <p className="text-slate-600">
            {product.description}
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">
            Ingredients
          </h2>

          <p className="text-slate-600">
            {product.ingredients}
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">
            Usage
          </h2>

          <p className="text-slate-600">
            {product.usage}
          </p>

        </div>

      </div>
    </div>
  );
}