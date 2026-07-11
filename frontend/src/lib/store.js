import { create } from "zustand";

export const authUser = create((set) => ({
  auth: "",
  isLoggedIn: false,
  isLoading: false,

  login: () => {
    set({ isLoggedIn: true, isLoading: true });
  },
}));
