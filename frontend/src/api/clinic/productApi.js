const mockProducts = [
  {
    id: 1,
    name: "Premium Dog Food",
    category: "Nutrition",
    price: 12000,
    stock: 24,
    image_url:
      "https://placehold.co/600x400",
    is_active: true,
    description:
      "High quality nutrition."
  },

  {
    id: 2,
    name: "Cat Vitamins",
    category: "Supplements",
    price: 8500,
    stock: 5,
    image_url:
      "https://placehold.co/600x400",
    is_active: true,
    description:
      "Vitamin support for cats."
  },

  {
    id: 3,
    name: "Anti Tick Spray",
    category: "Medication",
    price: 6500,
    stock: 2,
    image_url:
      "https://placehold.co/600x400",
    is_active: false,
    description:
      "External parasite treatment."
  }
];

export const getProducts =
async () => {
  return mockProducts;
};

export const createProduct =
async (data) => {
  console.log(
    "CREATE PRODUCT",
    data
  );

  return { success: true };
};

export const updateProduct =
async (id, data) => {
  console.log(
    "UPDATE PRODUCT",
    id,
    data
  );

  return { success: true };
};

export const deleteProduct =
async (id) => {
  console.log(
    "DELETE PRODUCT",
    id
  );

  return { success: true };
};