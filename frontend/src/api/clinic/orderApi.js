import apiClient from "../apiClient";
import { buildImageUrl } from "../shopApi";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const normalizeOrderItem = (raw) => {
  if (!raw) return null;
  const image = raw.image || null;
  const unitPrice = Number(raw.unit_price ?? raw.price ?? 0);
  const quantity = Number(raw.quantity ?? 1);
  return {
    id: raw.id,
    product_id: raw.product_id,
    name: raw.name || null,
    image,
    image_url: buildImageUrl(image),
    quantity,
    unit_price: unitPrice,
    line_total: Number(raw.line_total ?? unitPrice * quantity),
  };
};

export const normalizeOrder = (raw) => {
  if (!raw) return null;
  const items = (raw.items || []).map(normalizeOrderItem);
  const subtotal =
    raw.subtotal != null
      ? Number(raw.subtotal)
      : raw.total_amount != null && raw.delivery_fee != null
      ? Number(raw.total_amount) - Number(raw.delivery_fee)
      : items.reduce((s, i) => s + i.line_total, 0);
  const delivery_fee = Number(raw.delivery_fee ?? 0);
  const total =
    raw.total != null
      ? Number(raw.total)
      : raw.total_amount != null
      ? Number(raw.total_amount)
      : Number((subtotal + delivery_fee).toFixed(2));

  return {
    id: raw.id,
    order_code: raw.order_code || null,
    status: (raw.status || "PENDING").toString().toUpperCase(),
    total,
    total_amount: total,
    subtotal,
    delivery_fee,
    items,
    items_count: raw.items_count ?? items.length,
    customer: raw.customer || raw.owner_name || raw.customer_name || null,
    customer_name: raw.customer_name || raw.customer || raw.owner_name || null,
    phone: raw.phone || null,
    address: raw.address || raw.delivery_address || null,
    delivery_address: raw.delivery_address || raw.address || null,
    notes: raw.notes || null,
    payment_method: raw.payment_method || null,
    created_at: raw.created_at || raw.date || null,
    estimated_delivery: raw.estimated_delivery || null,
    timeline: Array.isArray(raw.timeline) ? raw.timeline : [],
  };
};

export const getOrders = async (params = {}) => {
  const response = await apiClient.get("/clinic/orders", { params });
  const data = unwrap(response);
  return (Array.isArray(data) ? data : []).map(normalizeOrder);
};

export const getOrder = async (id) => {
  const response = await apiClient.get(`/clinic/orders/${id}`);
  return normalizeOrder(unwrap(response));
};

export const updateOrderStatus = async (id, status) => {
  const response = await apiClient.patch(`/clinic/orders/${id}/status`, { status });
  return normalizeOrder(unwrap(response));
};