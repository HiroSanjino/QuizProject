import api from "../api/api";

export const registerUser = (userData) => {
  return api.post("/register", userData);
};

export const loginUser = (loginData) => {
  return api.post("/login", loginData);
};