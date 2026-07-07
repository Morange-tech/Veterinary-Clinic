import apiClient from "./apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const normalizePetCategory = (raw) => {
  if (!raw) return null;
  return {
    id: raw.id,
    name: raw.name || "Category",
    description: raw.description || "",
  };
};

const STORAGE_URL = import.meta.env.VITE_STORAGE_URL;;

export const normalizePet = (raw) => {
  if (!raw) return null;
  
  const rawImage = raw.image || raw.image_url || null;

let finalImageUrl = "/images/pet-placeholder.jpg";

if (rawImage) {
    if (/^https?:\/\//.test(rawImage)) {
        finalImageUrl = rawImage;
    } else {
        const cleanPath = rawImage
            .replace(/^public\//, "")
            .replace(/^storage\//, "")
            .replace(/^\/+/, "");

        finalImageUrl = `${STORAGE_URL}/${cleanPath}`;
    }
}

  return {
    id: raw.id,
    name: raw.name || "Unnamed pet",
    species: raw.species || raw.type || raw.petType || null,
    breed: raw.breed || null,
    age: raw.age != null ? Number(raw.age) : null,
    weight: raw.weight != null ? Number(raw.weight) : null,
    gender: raw.gender || null,
    color: raw.color || null,
    category: raw.category ? normalizePetCategory(raw.category) : null,
    category_id: raw.category_id || raw.category?.id || null,
    
    // 🟢 This will now correctly evaluate to: http://127.0.0/pets/BfziTOx7krxKn5gWQgAOHLCBwC5OsF3of1ebAD0t.jpg
    image: finalImageUrl, 
    notes: raw.notes || null, 
    created_at: raw.created_at || null,
    updated_at: raw.updated_at || null,
  };
};

const normalizeList = (data) => (Array.isArray(data) ? data : []).map(normalizePet);

export const getPetCategories = async () => {
  const response = await apiClient.get("/pet-categories");
  const data = unwrap(response);
  return (Array.isArray(data) ? data : []).map(normalizePetCategory);
};

export const getPets = async () => {
  const response = await apiClient.get("/pets");
  return normalizeList(unwrap(response));
};

export const getPetById = async (id) => {
  const response = await apiClient.get(`/pets/${id}`);
  return normalizePet(unwrap(response));
};

export const createPet = async (formDataPayload) => {
  const response = await apiClient.post("/pets", formDataPayload, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return normalizePet(unwrap(response));
};

export const updatePet = async (id, formDataPayload) => {
  const response = await apiClient.post(`/pets/${id}`, formDataPayload, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return normalizePet(unwrap(response));
};

export const deletePet = async (id) => {
  const response = await apiClient.delete(`/pets/${id}`);
  return unwrap(response);
  };