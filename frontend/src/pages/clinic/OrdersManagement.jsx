import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";
import OrderStats from "../../components/clinic/orders/OrderStats";
import OrderFilters from "../../components/clinic/orders/OrderFilters";
import OrdersTable from "../../components/clinic/orders/OrdersTable";
import OrderDetailsModal from "../../components/clinic/orders/OrderDetailsModal";

import {
  getOrders,
  updateOrderStatus,
} from "../../api/clinic/orderApi";

export default function OrdersManagement() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fetchOrders = async () => {
      const data = await getOrders();
      if (!cancelled) setOrders(data);
    };
    fetchOrders();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleStatusUpdate = async (
    orderId,
    newStatus
  ) => {
    try {
      await updateOrderStatus(orderId, newStatus);

      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId
            ? { ...order, status: newStatus }
            : order
        )
      );

      setSelectedOrder((prev) =>
        prev
          ? { ...prev, status: newStatus }
          : null
      );
    } catch (error) {
      console.error(error);
    }
  };

  const filtered = orders.filter((order) => {
    const matchesSearch =
      order.order_code
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      !status || order.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <DashboardLayout>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Orders</h1>
          <p className="text-slate-500 mt-1">Manage customer orders</p>
        </div>
      </div>

      <div className="space-y-6">
        <OrderStats orders={orders} />

        <OrderFilters
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
        />

        <OrdersTable
          orders={filtered}
          onView={setSelectedOrder}
        />
      </div>

      <OrderDetailsModal
        key={selectedOrder ? `order-${selectedOrder.id}` : "new-order"}
        isOpen={!!selectedOrder}
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onStatusChange={handleStatusUpdate}
      />
    </DashboardLayout>
  );
}