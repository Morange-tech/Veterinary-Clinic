import apiClient from "../apiClient";

/* export const getVeterinarians =
async () => {
  const response =
    await apiClient.get(
      "/clinic/veterinarians"
    );

  return response.data;
};

export const createVeterinarian =
async (data) => {
  const response =
    await apiClient.post(
      "/clinic/veterinarians",
      data
    );

  return response.data;
};

export const updateVeterinarian =
async (id, data) => {
  const response =
    await apiClient.put(
      `/clinic/veterinarians/${id}`,
      data
    );

  return response.data;
};

export const deleteVeterinarian =
async (id) => {
  const response =
    await apiClient.delete(
      `/clinic/veterinarians/${id}`
    );

  return response.data;
}; */
// api/clinic/veterinarianApi.js

const mockVeterinarians = [
  {
    id: 1,
    first_name: "Michael",
    last_name: "Johnson",
    specialty: "General Practice",
    years_experience: 8,
    phone: "+237699123456",
    rating: 4.8,
    is_available: true,
    image_url:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
    bio: "Experienced veterinarian specializing in preventive care."
  },

  {
    id: 2,
    first_name: "Sarah",
    last_name: "Williams",
    specialty: "Surgery",
    years_experience: 6,
    phone: "+237677555111",
    rating: 4.7,
    is_available: true,
    image_url:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2",
    bio: "Specialist in small animal surgery."
  },

  {
    id: 3,
    first_name: "David",
    last_name: "Brown",
    specialty: "Vaccination",
    years_experience: 4,
    phone: "+237688999111",
    rating: 4.5,
    is_available: false,
    image_url:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7",
    bio: "Vaccination and pet wellness specialist."
  }
];

export const getVeterinarians =
  async () => {
    return mockVeterinarians;
  };

export const createVeterinarian =
  async (data) => {
    console.log(
      "CREATE VET",
      data
    );

    return {
      success: true
    };
  };

export const updateVeterinarian =
  async (id, data) => {
    console.log(
      "UPDATE VET",
      id,
      data
    );

    return {
      success: true
    };
  };

export const deleteVeterinarian =
  async (id) => {
    console.log(
      "DELETE VET",
      id
    );

    return {
      success: true
    };
  };