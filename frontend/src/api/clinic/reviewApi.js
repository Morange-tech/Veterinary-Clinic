import apiClient from "../apiClient";

 //  REAL BACKEND VERSION

/*
export const getReviews = async () => {
  const response =
    await apiClient.get(
      "/reviews"
    );

  return response.data;
};

export const getReviewById =
  async (id) => {
    const response =
      await apiClient.get(
        `/reviews/${id}`
      );

    return response.data;
  };

export const hideReview =
  async (id) => {
    const response =
      await apiClient.patch(
        `/reviews/${id}/hide`
      );

    return response.data;
  };

export const showReview =
  async (id) => {
    const response =
      await apiClient.patch(
        `/reviews/${id}/show`
      );

    return response.data;
  };

export const deleteReview =
  async (id) => {
    const response =
      await apiClient.delete(
        `/reviews/${id}`
      );

    return response.data;
  };
*/

  // MOCK VERSION

export const getReviews =
  async () => {
    return [
      {
        id: 1,
        customer_name:
          "Maurice N.",
        rating: 5,
        comment:
          "Excellent service. The veterinarian was very professional and my dog recovered quickly.",
        created_at:
          "2026-06-15",
        is_visible: true,
      },

      {
        id: 2,
        customer_name:
          "Sarah T.",
        rating: 4,
        comment:
          "Very clean clinic and friendly staff.",
        created_at:
          "2026-06-12",
        is_visible: true,
      },

      {
        id: 3,
        customer_name:
          "John M.",
        rating: 2,
        comment:
          "Had to wait longer than expected before being attended.",
        created_at:
          "2026-06-10",
        is_visible: true,
      },

      {
        id: 4,
        customer_name:
          "Brenda K.",
        rating: 5,
        comment:
          "Great experience. Highly recommended.",
        created_at:
          "2026-06-08",
        is_visible: true,
      },

      {
        id: 5,
        customer_name:
          "Paul A.",
        rating: 1,
        comment:
          "Communication could be improved.",
        created_at:
          "2026-06-05",
        is_visible: false,
      },
    ];
  };

export const getReviewById =
  async (id) => {
    const reviews =
      await getReviews();

    return reviews.find(
      (review) =>
        review.id === id
    );
  };

export const hideReview =
  async (id) => {
    console.log(
      "Hide review",
      id
    );

    return {
      success: true,
    };
  };

export const showReview =
  async (id) => {
    console.log(
      "Show review",
      id
    );

    return {
      success: true,
    };
  };

export const deleteReview =
  async (id) => {
    console.log(
      "Delete review",
      id
    );

    return {
      success: true,
    };
  };