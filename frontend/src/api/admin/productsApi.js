import { getAdminClinics } from "./clinicApi";

const mockProducts = [
  {
    id: 1,
    name: "Royal Canin Adult Dog Food",
    price: 18500,
    stock: 24,
    company: "Royal Canin",
    category: "Food",
    image: "https://placehold.co/300x300/17AE86/FFFFFF?text=Dog+Food",
    clinicId: 1,
    clinicName: "VetCare Bonanjo",
  },
  {
    id: 2,
    name: "Hill's Science Diet Kitten",
    price: 14200,
    stock: 18,
    company: "Hill's Pet Nutrition",
    category: "Food",
    image: "https://placehold.co/300x300/99C5A6/FFFFFF?text=Kitten+Food",
    clinicId: 2,
    clinicName: "VetCare Yaoundé",
  },
  {
    id: 3,
    name: "Frontline Plus Flea Treatment",
    price: 22000,
    stock: 32,
    company: "Boehringer Ingelheim",
    category: "Medication",
    image: "https://placehold.co/300x300/17AE86/FFFFFF?text=Flea+Treatment",
    clinicId: 1,
    clinicName: "VetCare Bonanjo",
  },
  {
    id: 4,
    name: "KONG Classic Dog Toy",
    price: 8500,
    stock: 45,
    company: "KONG",
    category: "Toys",
    image: "https://placehold.co/300x300/99C5A6/FFFFFF?text=Dog+Toy",
    clinicId: 3,
    clinicName: "VetCare Bonabert",
  },
  {
    id: 5,
    name: "Purina Pro Plan Veterinary Diets",
    price: 25000,
    stock: 12,
    company: "Nestlé Purina",
    category: "Food",
    image: "https://placehold.co/300x300/17AE86/FFFFFF?text=Vet+Diet",
    clinicId: 4,
    clinicName: "VetCare Bafoussam",
  },
  {
    id: 6,
    name: "Bayer Tapeworm Dewormer",
    price: 16500,
    stock: 28,
    company: "Bayer",
    category: "Medication",
    image: "https://placehold.co/300x300/99C5A6/FFFFFF?text=Dewormer",
    clinicId: 2,
    clinicName: "VetCare Yaoundé",
  },
  {
    id: 7,
    name: "PetSafe Gentle Leader Headcollar",
    price: 13000,
    stock: 15,
    company: "PetSafe",
    category: "Accessories",
    image: "https://placehold.co/300x300/17AE86/FFFFFF?text=Headcollar",
    clinicId: 5,
    clinicName: "VetCare Limbe",
  },
  {
    id: 8,
    name: "Virbac CET Enzymatic Toothpaste",
    price: 9800,
    stock: 38,
    company: "Virbac",
    category: "Hygiene",
    image: "https://placehold.co/300x300/99C5A6/FFFFFF?text=Toothpaste",
    clinicId: 6,
    clinicName: "VetCare Bamenda",
  },
  {
    id: 9,
    name: "Blue Buffalo Life Protection",
    price: 21000,
    stock: 20,
    company: "Blue Buffalo",
    category: "Food",
    image: "https://placehold.co/300x300/17AE86/FFFFFF?text=Blue+Buffalo",
    clinicId: 3,
    clinicName: "VetCare Bonabert",
  },
  {
    id: 10,
    name: "Advantage II for Cats",
    price: 19500,
    stock: 22,
    company: "Elanco",
    category: "Medication",
    image: "https://placehold.co/300x300/99C5A6/FFFFFF?text=Advantage+II",
    clinicId: 5,
    clinicName: "VetCare Limbe",
  },
  {
    id: 11,
    name: "Zesty Paws Multivitamin",
    price: 17500,
    stock: 30,
    company: "Zesty Paws",
    category: "Supplements",
    image: "https://placehold.co/300x300/17AE86/FFFFFF?text=Multivitamin",
    clinicId: 4,
    clinicName: "VetCare Bafoussam",
  },
  {
    id: 12,
    name: "Feliway Classic Diffuser",
    price: 24000,
    stock: 10,
    company: "Ceva",
    category: "Behavior",
    image: "https://placehold.co/300x300/99C5A6/FFFFFF?text=Feliway",
    clinicId: 6,
    clinicName: "VetCare Bamenda",
  },
];

export const getAdminProducts = async () => {
  return mockProducts;
};

export const getAdminProductById = async (id) => {
  const product = mockProducts.find((p) => p.id === Number(id));
  if (!product) throw new Error("Product not found");
  return product;
};

export const getProductsByClinic = async (clinicId) => {
  return mockProducts.filter((p) => p.clinicId === Number(clinicId));
};

export const getProductsWithClinics = async () => {
  const clinics = await getAdminClinics();
  return mockProducts.map((product) => {
    const clinic = clinics.find((c) => c.id === product.clinicId);
    return {
      ...product,
      clinicStatus: clinic?.status || "unknown",
    };
  });
};
