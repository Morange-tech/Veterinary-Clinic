import apiClient from "./apiClient";

export const getCenters = async (search = "") => {
  const response = await apiClient.get("/centers", {
    params: { search },
  });

  return response.data.data;
};


/* export const getCenters = async () => {
  const response = await apiClient.get("/centers");
  return response.data.data;
}; 
 */
