// api/clinic/dashboardApi.js

import apiClient from "../apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const normalizeDashboardStats = (raw) => {
  if (!raw) return null;

  const normalizeRecentAppointment = (appt) => ({
    id: appt?.id,
    petName: appt?.pet_name || appt?.petName || "Pet",
    ownerName: appt?.owner_name || appt?.ownerName || "Owner",
    status: appt?.status || "PENDING",
  });

  const normalizeRecentOrder = (order) => ({
    id: order?.id,
    orderNumber: order?.order_code || `ORD-${order?.id}`,
    total: Number(order?.total_amount ?? order?.total ?? 0),
    date: order?.created_at ? new Date(order.created_at).toLocaleDateString() : "—",
  });

  const normalizeLowStockProduct = (product) => ({
    id: product?.id,
    name: product?.name || "Product",
    stock: Number(product?.stock ?? 0),
  });

  const normalizeRecentReview = (review) => ({
    id: review?.id,
    rating: Number(review?.rating ?? 0),
    comment: review?.comment || "",
    author: review?.customer_name || review?.author || "Anonymous",
  });

  return {
    todayAppointments: raw.todayAppointments ?? raw.today_appointments ?? raw.total_appointments ?? 0,
    pendingAppointments: raw.pendingAppointments ?? raw.pending_appointments ?? 0,
    productCount: raw.productCount ?? raw.total_products ?? 0,
    monthlyRevenue: raw.monthlyRevenue ?? raw.monthly_revenue ?? 0,
    recentAppointments: Array.isArray(raw.recentAppointments)
      ? raw.recentAppointments.map(normalizeRecentAppointment)
      : Array.isArray(raw.recent_appointments)
      ? raw.recent_appointments.map(normalizeRecentAppointment)
      : [],
    lowStockProducts: Array.isArray(raw.lowStockProducts)
      ? raw.lowStockProducts.map(normalizeLowStockProduct)
      : Array.isArray(raw.low_stock_products)
      ? raw.low_stock_products.map(normalizeLowStockProduct)
      : [],
    recentOrders: Array.isArray(raw.recentOrders)
      ? raw.recentOrders.map(normalizeRecentOrder)
      : Array.isArray(raw.recent_orders)
      ? raw.recent_orders.map(normalizeRecentOrder)
      : [],
    recentReviews: Array.isArray(raw.recentReviews)
      ? raw.recentReviews.map(normalizeRecentReview)
      : Array.isArray(raw.recent_reviews)
      ? raw.recent_reviews.map(normalizeRecentReview)
      : [],
  };
};

export const getDashboardStats = async () => {
  const response = await apiClient.get("/clinic/dashboard");
  return normalizeDashboardStats(unwrap(response));
};