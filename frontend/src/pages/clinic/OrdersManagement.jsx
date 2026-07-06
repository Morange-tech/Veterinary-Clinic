import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";
import OrderStats from "../../components/clinic/orders/OrderStats";
import OrderFilters from "../../components/clinic/orders/OrderFilters";
import OrdersTable from "../../components/clinic/orders/OrdersTable";
import OrderDetailsModal from "../../components/clinic/orders/OrderDetailsModal";
import { SkeletonList } from "../../components/ui/Skeleton";
import Pagination from "../../components/ui/Pagination";
import PageMeta from "../../components/seo/PageMeta";

import {
  getOrders,
  updateOrderStatus,
} from "../../api/clinic/orderApi";

export default function OrdersManagement() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    setPage(1);
  }, [search, status]);

  useEffect(() => {
    let cancelled = false;
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getOrders();
        if (!cancelled) setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load orders");
      } finally {
        if (!cancelled) setLoading(false);
      }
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
      console.error("Failed to update order status:", error);
      alert(error?.message || "Failed to update order status");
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

  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const paginatedOrders = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <DashboardLayout>
      <PageMeta title="Orders — Clinic" />
      <div className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Orders</h1>
          <p className="text-slate-500 mt-1">Manage customer orders</p>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="space-y-6">
        <OrderStats orders={orders} />

        <OrderFilters
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
        />

        {loading ? (
          <SkeletonList count={4} />
        ) : (
          <>
            <OrdersTable
              orders={paginatedOrders}
              onView={setSelectedOrder}
            />
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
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