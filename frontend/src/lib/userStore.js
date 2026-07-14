import { create } from "zustand";
import { api } from "./axios";
import toast from "react-hot-toast";

export const authUser = create((set) => ({
  auth: null,
  isSignIn: false,
  isChecking: true,
  isSignUp: false,

  checkAuth: async () => {
    // set({ isChecking: true })
    try {
      const res = await api.get("/user/check");
      set({ auth: res.data });
    } catch (error) {
      console.log("Error in checkAuth:", error);
      set({ auth: null });
    } finally {
      set({ isChecking: false });
    }
  },

  signUp: async (data) => {
    set({ isSignUp: true });
    try {
      const res = await api.post("/user", data);
      set({ auth: res.data });
      toast.success("User Created Successfully");
    } catch (err) {
      toast.error("Invalid email or password");
      console.error(err?.data?.message || err.error);
      set({ auth: null });
    } finally {
      set({ isSignUp: false });
    }
  },
  login: async (data) => {
    set({ isSignIn: true });
    try {
      const res = await api.post("/user/login", data);
      set({ auth: res.data });
      toast.success("User LoggedIn Successfully");
    } catch (err) {
      toast.error("Invalid email or password");
      console.error(err?.data?.message || err.error);
      set({ auth: null });
    } finally {
      set({ isSignIn: false });
    }
  },
  logOut: async () => {
    try {
      await api.post("/user/logout");
      set({ auth: null });
      toast.success("User Logged out Successfully");
    } catch (error) {
      toast.error("Error Logging out");
      console.log("Logout error:", error);
    }
  },
  getProfile: async () => {
    try {
      await api.get("/user/profile");
      set({ auth: null });
      toast.success("User get Profile Successfully");
    } catch (error) {
      toast.error("Error get Profile ");
      console.log("get Profile error:", error);
    }
  },
  updateProfile: async (data) => {
    try {
      const res = await api.put("/user/profile", data);
      set({ auth: res.data });
      toast.success("User Update Profile Successfully");
    } catch (error) {
      toast.error("Error Update Profile");
      console.log("Update Profile error:", error);
      set({ auth: null });
    }
  },
}));
