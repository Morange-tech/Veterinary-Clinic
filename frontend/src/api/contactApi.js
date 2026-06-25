import apiClient from "./apiClient";

export const sendFeedback = async (payload) => {
  try {
    const response = await apiClient.post(
      "/feedbacks", 
      payload
    );
    
    // Aligné sur votre structure standard data.data
    return response.data?.data || response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 
      "Failed to send your message. Please try again."
    );
  }
};