import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createOrder } from "../../../api/orderApi";

export default function Checkout() {
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      phone: "",
      address: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const order =
        await createOrder(
          formData
        );

      navigate(
        `/orders/${order.id}`
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold mb-8">
          Checkout
        </h1>

        <form
          onSubmit={
            handleSubmit
          }
          className="
            bg-white
            rounded-3xl
            border
            p-8
          "
        >

          <div className="space-y-5">

            <input
              type="text"
              name="name"
              value={
                formData.name
              }
              onChange={
                handleChange
              }
              placeholder="Full Name"
              className="
                w-full
                border
                rounded-xl
                p-4
              "
              required
            />

            <input
              type="text"
              name="phone"
              value={
                formData.phone
              }
              onChange={
                handleChange
              }
              placeholder="Phone Number"
              className="
                w-full
                border
                rounded-xl
                p-4
              "
              required
            />

            <textarea
              name="address"
              value={
                formData.address
              }
              onChange={
                handleChange
              }
              placeholder="Delivery Address"
              rows={4}
              className="
                w-full
                border
                rounded-xl
                p-4
              "
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                bg-emerald-600
                hover:bg-emerald-700
                disabled:opacity-50
                text-white
                py-4
                rounded-2xl
              "
            >
              {loading
                ? "Placing Order..."
                : "Place Order"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}