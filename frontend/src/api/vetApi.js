import apiClient from "./apiClient";

// Get all clinics

export const getClinics = async () => {
  const response = await apiClient.get("/clinics");
  return response.data;
};

// Get single clinic details (vets, address, phone, etc.)
export const getClinicDetails = async (clinicId) => {
  const response = await apiClient.get(
    `/clinics/${clinicId}`
  );
  return response.data;
};

/* export const getClinics = async () => {
  return [
    {
      id: 1,
      name: "VetCare Douala Akwa",
      address: "Akwa, Douala",
      veterinarians: 4,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Animal Health Clinic",
      address: "Bonamoussadi, Douala",
      veterinarians: 3,
      rating: 4.9,
    },
    {
      id: 3,
      name: "Pet Wellness Center",
      address: "Bali, Douala",
      veterinarians: 2,
      rating: 4.7,
    },
  ];
};

export const getClinicDetails = async (clinicId) => {
  return {
    id: clinicId,
    name: "VetCare Douala Akwa",
    address: "Akwa, Douala",
    phone: "+237699123456",

    veterinarians: [
      {
        id: 1,
        name: "Dr. Michael Johnson",
        specialty: "General Practice",
        rating: 4.9,

        availableSlots: [
          "09:00",
          "10:00",
          "11:00",
          "14:00",
        ],
      },

      {
        id: 2,
        name: "Dr. Sarah Williams",
        specialty: "Surgery",
        rating: 4.8,

        availableSlots: [
          "08:30",
          "10:30",
          "13:00",
        ],
      },

      {
        id: 3,
        name: "Dr. David Brown",
        specialty: "Vaccination",
        rating: 4.7,

        availableSlots: [
          "09:30",
          "12:00",
          "15:00",
        ],
      },
    ],
  };
}; */

/* export const getClinicReviews = async () => {
  return {
  id: clinicId,
  name: "VetCare Douala Akwa",
  address: "Akwa, Douala",
  phone: "+237699123456",

  veterinarians: [
    // existing vets
  ],

  reviews: [
    {
      id: 1,
      author: "Sarah M.",
      rating: 5,
      comment:
        "Excellent care and friendly staff.",
    },

    {
      id: 2,
      author: "John T.",
      rating: 4,
      comment:
        "Easy booking process and professional service.",
    },

    {
      id: 3,
      author: "Martha N.",
      rating: 5,
      comment:
        "My cat was treated with great care.",
    },
  ],
};
} */