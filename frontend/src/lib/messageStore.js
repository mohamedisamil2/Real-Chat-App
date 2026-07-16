import { create } from "zustand";
import { api } from "./axios";
import toast from "react-hot-toast";
import { authUser } from "./userStore";

export const messageStore = create((set, get) => ({
  allContacts: [],
  messages: [],
  chats: [],
  activeTab: "chats",
  selectedUser: null,
  isUserLoading: false,
  isMessagesLoading: false,
  imagePreview: null,

  setImagePreview: (image) => set({ imagePreview: image }),
  clearImagePreview: () => set({ imagePreview: null }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setSelectedUser: (selectedUser) => set({ selectedUser: selectedUser }),

  getAllContact: async () => {
    set({ isUserLoading: false });
    try {
      const res = await api.get("/message/contacts");
      set({ allContacts: res.data });
    } catch (error) {
      toast.error(error?.response?.data?.message);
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
      toast.error(error?.response?.data?.message);
    } finally {
      set({ isUserLoading: false });
    }
  },
  getMessagesById: async (userId) => {
    set({ isMessagesLoading: true });
    try {
      const res = await api.get(`/message/${userId}`);
      set({ messages: res.data });
    } catch (error) {
      toast.error("faild to get user id");
      console.log(error?.response?.data?.message);
    } finally {
      set({ isMessagesLoading: false });
    }
  },
  sendMessages: async (messageData) => {
    const { selectedUser, messages } = get();
    const { auth } = authUser.getState();

    const tempId = `temp-${Date.now()}`;

    const optimisticMessage = {
      _id: tempId,
      senderId: auth._id,
      recieverId: selectedUser._id,
      text: messageData.text,
      image: messageData.image,
      createdAt: new Date().toISOString(),
      isOptimistic: true,
    };

    set((state) => ({
      messages: [...state.messages, optimisticMessage],
    }));
    try {
      const res = await api.post(
        `/message/send/${selectedUser._id}`,
        messageData,
      );
      set({ messages: messages.concat(res.data) });
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  },

  subscribeToMessage: () => {
    const socket = authUser.getState().socket;
    console.log(socket)

    socket.on("message", (message) => {
      const currentMessage = get().messages;
      set({ messages: [...currentMessage, message] });
    });
  },
  UnsubscribeFromMessage: () => {
    const socket = authUser.getState().socket;

    socket.off("message");
  },
}));
