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
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const data = await getOrders();
    setOrders(data);
  };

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
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Orders</h1>
        <p className="text-slate-500">
          Manage customer orders
        </p>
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
        isOpen={!!selectedOrder}
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onStatusChange={handleStatusUpdate}
      />
    </DashboardLayout>
  );
}