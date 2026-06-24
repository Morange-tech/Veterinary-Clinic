import OrderStatusBadge
from "./OrderStatusBadge";

export default function OrdersTable({
  orders,
  onView,
}) {
  return (
    <div
      className="
        bg-white
        rounded-3xl
        border
        overflow-hidden
      "
    >
      <table className="w-full">

        <thead>
          <tr
            className="
              border-b
              bg-slate-50
            "
          >
            <th className="p-4 text-left">
              Code
            </th>

            <th className="p-4 text-left">
              Amount
            </th>

            <th className="p-4 text-left">
              Status
            </th>

            <th className="p-4 text-left">
              Date
            </th>

            <th className="p-4 text-center">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>

          {orders.map(
            (order) => (
              <tr
                key={order.id}
                className="
                  border-b
                "
              >
                <td className="p-4">
                  {
                    order.order_code
                  }
                </td>

                <td className="p-4">
                  FCFA{" "}
                  {
                    order.total_amount
                  }
                </td>

                <td className="p-4">
                  <OrderStatusBadge
                    status={
                      order.status
                    }
                  />
                </td>

                <td className="p-4">
                  {
                    order.created_at
                  }
                </td>

                <td className="p-4 text-center">
                  <button
                    onClick={() =>
                      onView(order)
                    }
                    className="
                      bg-emerald-600
                      text-white
                      px-4 py-2
                      rounded-xl
                    "
                  >
                    View
                  </button>
                </td>
              </tr>
            )
          )}

        </tbody>

      </table>
    </div>
  );
}