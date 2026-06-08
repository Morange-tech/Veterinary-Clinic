import apiClient from "./apiClient";

/* export const getCenters = async (search = "") => {
  const response = await apiClient.get("/centers", {
    params: { search },
  });

  return response.data;
}; */


export const getCenters = async () => {
  const response = await apiClient.get("/centers");
  return response.data;
}; 

// MOCK DATA

/* export const getCenters = async () => {
  return [
    {
      id: 1,
      name: "VetCare Douala Akwa",
      address: "Akwa, Douala",
      contact: "+237699123456",
      email: "akwa@vetcare.cm",
    },
  ];
}; */