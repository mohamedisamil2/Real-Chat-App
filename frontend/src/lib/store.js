import { create } from "zustand";
import { api } from "./axios";
import toast from "react-hot-toast";

export const authUser = create((set) => ({
  auth: null,
  isLogedIn: true,
  isSignUp: false,

  login: async () => {
    try {
      const res = await api.post("/user/login");
      set({ auth: res.data });
    } catch (error) {
      console.log("Error in login:", error);
      set({ auth: null });
    } finally {
      set({ isLogedIn: false });
    }
  },

  signUp: async (data) => {
    set({ isSignUp: true });
    try {
      const res = await api.post("/user", data);
      set({ auth: res.data });
      toast.success("User Created Successfully");
    } catch (err) {
      toast.error(err?.data?.message || err.error);
      set({ auth: null });
    } finally {
      set({ isSignUp: false });
    }
  },
}));
