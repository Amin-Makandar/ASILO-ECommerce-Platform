import api, { unwrapData } from "./api";

export const loginUser = async (payload) => {
  const response = await api.post("/users/login", payload);
  return unwrapData(response);
};

export const registerUser = async (payload) => {
  const response = await api.post("/users", payload);
  return unwrapData(response);
};