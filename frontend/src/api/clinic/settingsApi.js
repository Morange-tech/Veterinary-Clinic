import apiClient from "../apiClient";

/* REAL VERSION

export const getClinicSettings = async () => {
  const response = await apiClient.get("/clinic/settings");
  return response.data;
};

export const updateClinicSettings = async (data) => {
  const response = await apiClient.put(
    "/clinic/settings",
    data
  );
  return response.data;
};

export const changePassword = async (data) => {
  const response = await apiClient.put(
    "/clinic/change-password",
    data
  );
  return response.data;
};
*/

// MOCK VERSION

export const getClinicSettings = async () => {
  return {
    name: "Paws & Care Veterinary Clinic",
    description: "Professional veterinary services",
    phone: "699112233",
    email: "clinic@email.com",
    address: "Akwa, Douala",
    city: "Douala",
    logo_url: "",

    opening_time: "08:00",
    closing_time: "18:00",
    appointment_duration: 30,

    notify_appointments: true,
    notify_orders: true,
    notify_reviews: true,
    notify_low_stock: true,
  };
};

export const updateClinicSettings = async (data) => {
  console.log(data);
  return data;
};

export const changePassword = async (data) => {
  console.log(data);
  return true;
};

// REAL VERSION

/*
export const getAccountSettings = async () => {
  const response =
    await apiClient.get(
      "/users/profile"
    );

  return response.data;
};

export const updateAccountSettings =
  async (data) => {
    const response =
      await apiClient.put(
        "/users/profile",
        data
      );

    return response.data;
  };
*/

// MOCK VERSION

export const getAccountSettings =
  async () => {
    return {
      id: 1,
      name: "Clinic Manager",
      email:
        "manager@clinic.com",
      profile_image_url: "",
    };
  };

export const updateAccountSettings =
  async (data) => {
    console.log(data);
    return data;
  };