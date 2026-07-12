import { create } from "zustand";
import { api } from "./axios";
import toast from "react-hot-toast";

export const messageStore = create((set) => ({
  allContacts: [],
  messages: [],
  chats: [],
  activeTab: "chats",
  selectedUser: null,
  isUserLoading: false,
  isMessagesLoading: false,

  setActiveTab: (tab) => set({ activeTab: tab }),
  setSelectedUser: (selectedUser) => set({ selectedUser: selectedUser }),

  getAllContact: async () => {
    try {
      const res = await api.get("/message/contacts");
      set({ allContacts: res.data });
    } catch (error) {
      toast.error(error.data.message);
    } finally {
      set({ isUserLoading: false });
    }
  },

  getChatPartner: async () => {
    set({ isUserLoading: true });
    try {
      const res = await api.get("/message/chats");
      set({ chats: res.data });
    } catch (error) {
      toast.error(error.data.message);
    } finally {
      set({ isUserLoading: false });
    }
  },
}));
