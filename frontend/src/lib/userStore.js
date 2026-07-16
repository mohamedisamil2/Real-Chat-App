import { create } from "zustand";
import { api } from "./axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

const BASE_URL =
  import.meta.env.MODE === "development" ? "http://localhost:5000" : "/";

export const authUser = create((set, get) => ({
  auth: null,
  isSignIn: false,
  isChecking: true,
  isSignUp: false,
  socket: null,
  onlineUsers: [],

  checkAuth: async () => {
    // set({ isChecking: true })
    try {
      const res = await api.get("/user/check");
      set({ auth: res.data });

      get().connectSocket();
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
      get().connectSocket();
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
      get().connectSocket();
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
      get().disconnectSocket();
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

  connectSocket: () => {
    const { auth } = get();
    if (!auth || get().socket?.connected) return;
    // console.log(auth);

    const socket = io(BASE_URL, {
      withCredentials: true,
    });

    socket.connect();
    // console.log(socket);

    set({ socket });

    // listen for online user events
    socket.on("getOnlineUsers", (userIds) => {
      console.log("Received Online Users:", userIds);
      set({ onlineUsers: userIds });
    });
  },

  // disconnected users
  disconnectSocket: () => {
    if (get().socket?.connected) get().socket.disconnect();
  },
}));
