import api, { unwrapData } from "./api";

/* ============================= */
/* GET ALL CATEGORIES */
/* ============================= */
export const getCategories = async () => {
  try {
    const response = await api.get("/categories");
    const data = unwrapData(response);

    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};

/* ============================= */
/* CREATE CATEGORY */
/* ============================= */
export const createCategory = async (name) => {
  try {
    const response = await api.post("/categories", null, {
      params: { name }, // backend expects @RequestParam
    });

    return unwrapData(response);
  } catch (error) {
    console.error("Error creating category:", error);
    throw error;
  }
};