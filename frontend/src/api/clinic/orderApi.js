import apiClient from "../apiClient";

//Get all orders
/* export const getOrders = async () => {
  const response = await apiClient.get(
    "/orders"
  );

  return response.data;
}; */

//Get single order
export const getOrder = async (
  id
) => {
  const response =
    await apiClient.get(
      `/orders/${id}`
    );

  return response.data;
};

/* 
//Update order status
export const updateOrderStatus =
  async (id, status) => {
    const response =
      await apiClient.patch(
        `/orders/${id}/status`,
        { status }
      );

    return response.data;
  };

// Delete order
export const deleteOrder =
  async (id) => {
    const response =
      await apiClient.delete(
        `/orders/${id}`
      );

    return response.data;
  }; */

  //MOCK version
  export const getOrders =
  async () => {
    return [
      {
        id: 1,
        order_code: "ORD-001",
        total_amount: 25000,
        status: "PENDING",
        phone: "699112233",
        delivery_address:
          "Akwa, Douala",
        created_at:
          "2026-06-20",
      },

      {
        id: 2,
        order_code: "ORD-002",
        total_amount: 42000,
        status: "CANCELLED",
        phone: "677445566",
        delivery_address:
          "Bonamoussadi",
        created_at:
          "2026-06-19",
      },

      {
        id: 3,
        order_code: "ORD-003",
        total_amount: 15000,
        status: "COMPLETED",
        phone: "655998877",
        delivery_address:
          "Bali, Douala",
        created_at:
          "2026-06-18",
      },
    ];
  };

  export const updateOrderStatus = async (
  id,
  status
) => {
  console.log("Update order", id, status);

  return {
    success: true,
  };
};

export const deleteOrder = async (
  id
) => {
  console.log("Delete order", id);

  return {
    success: true,
  };
};