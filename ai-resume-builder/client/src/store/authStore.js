import { create } from "zustand";
const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  login: (token, userData) => {
    console.log("Storing token and user data:", token, userData);
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
    set({ token, user: userData });
  },
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    set({ token: null, user: null });
  },
}));

export default useAuthStore;
