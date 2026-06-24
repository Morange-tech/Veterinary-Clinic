import { useState, useEffect } from "react";
import OrderStatusBadge from "./OrderStatusBadge";

export default function OrderDetailsModal({
isOpen,
order,
onClose,
onStatusChange,
}) {
const [selectedStatus, setSelectedStatus] =
useState("");

const [confirmed, setConfirmed] =
useState(false);

useEffect(() => {
if (order) {
setSelectedStatus(order.status);
setConfirmed(false);
}
}, [order]);

if (!isOpen || !order) return null;

const handleSave = () => {
if (
confirmed &&
selectedStatus !== order.status
) {
onStatusChange(
order.id,
selectedStatus
);


  onClose();
}

};

const statusOptions = [
"PENDING",
"COMPLETED",
"CANCELLED",
];

return ( 
<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
  <div
    className="
      bg-white
      rounded-3xl
      w-full
      max-w-2xl
      p-8
      max-h-[90vh]
      overflow-y-auto
    "
  >

    <div className="flex justify-between items-start mb-6">

      <div>
        <h2 className="text-3xl font-bold">
          {order.order_code}
        </h2>

        <p className="text-slate-500 mt-1">
          Order Details
        </p>
      </div>

      <OrderStatusBadge
        status={order.status}
      />

    </div>

    <div className="grid md:grid-cols-2 gap-6 mb-8">

      <div>
        <p className="text-slate-500 text-sm">
          Customer
        </p>

        <p className="font-semibold">
          {order.customer_name ||
            "Unknown Customer"}
        </p>
      </div>

      <div>
        <p className="text-slate-500 text-sm">
          Phone
        </p>

        <p className="font-semibold">
          {order.phone}
        </p>
      </div>

      <div>
        <p className="text-slate-500 text-sm">
          Total Amount
        </p>

        <p className="font-semibold">
          FCFA {order.total_amount}
        </p>
      </div>

      <div>
        <p className="text-slate-500 text-sm">
          Date
        </p>

        <p className="font-semibold">
          {new Date(
            order.created_at
          ).toLocaleDateString()}
        </p>
      </div>

    </div>

    <div className="mb-6">

      <h3 className="font-semibold mb-3">
        Update Status
      </h3>

      <div className="flex flex-wrap gap-3">

        {statusOptions.map(
          (status) => (
            <button
              key={status}
              onClick={() => {
                setSelectedStatus(
                  status
                );

                setConfirmed(
                  false
                );
              }}
              className={`
                px-4 py-2
                rounded-xl
                border
                transition-all

                ${
                  selectedStatus ===
                    status &&
                  confirmed
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : selectedStatus ===
                      status
                    ? "bg-amber-500 text-white border-amber-500"
                    : "hover:bg-slate-50"
                }
              `}
            >
              {status}
            </button>
          )
        )}

      </div>

    </div>

    {selectedStatus !==
      order.status && (

      <div
        className={`
          mb-6
          rounded-2xl
          p-5
          border

          ${
            confirmed
              ? "bg-emerald-50 border-emerald-200"
              : "bg-amber-50 border-red-500"
          }
        `}
      >

        <h4
          className={`
            font-semibold
            mb-2

            ${
              confirmed
                ? "text-emerald-700"
                : "text-red-500"
            }
          `}
        >
          {confirmed
            ? "Change Confirmed"
            : "Status Change Pending"}
        </h4>

        <p
          className={`
            text-sm mb-4

            ${
              confirmed
                ? "text-emerald-700"
                : "text-red-500"
            }
          `}
        >
          Current Status:
          <strong>
            {" "}
            {order.status}
          </strong>

          <br />

          New Status:
          <strong>
            {" "}
            {selectedStatus}
          </strong>

          <br />
          <br />

          This change will be
          recorded in the system
          and may not be reversible.
        </p>

        {!confirmed ? (
          <button
            onClick={() =>
              setConfirmed(
                true
              )
            }
            className="
              bg-red-500
              text-white
              px-4 py-2
              rounded-xl
            "
          >
            Confirm Change
          </button>
        ) : (
          <button
            disabled
            className="
              bg-emerald-600
              text-white
              px-4 py-2
              rounded-xl
              opacity-90
              cursor-default
            "
          >
            Confirmed
          </button>
        )}

      </div>
    )}

    <div className="flex justify-end gap-3">

      <button
        onClick={onClose}
        className="
          px-5 py-3
          border
          rounded-xl
        "
      >
        Close
      </button>

      <button
        onClick={handleSave}
        disabled={
          !confirmed ||
          selectedStatus ===
            order.status
        }
        className={`
          px-5 py-3
          rounded-xl
          text-white
          transition-all

          ${
            confirmed
              ? "bg-emerald-600 hover:bg-emerald-700"
              : "bg-slate-300 cursor-not-allowed"
          }
        `}
      >
        Save Changes
      </button>

    </div>

  </div>

</div>
);
}
