import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UIState, Notification } from "../types";

const initialState: UIState = {
  sidebarOpen: false,
  modals: {
    memberForm: false,
    pinjamanForm: false,
    simpananForm: false,
    angsuranForm: false,
    confirmation: false,
  },
  notifications: [],
  loading: {
    global: false,
    members: false,
    pinjaman: false,
    simpanan: false,
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    // Sidebar
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },

    // Modals
    openModal: (state, action: PayloadAction<keyof UIState["modals"]>) => {
      state.modals[action.payload] = true;
    },
    closeModal: (state, action: PayloadAction<keyof UIState["modals"]>) => {
      state.modals[action.payload] = false;
    },
    closeAllModals: (state) => {
      state.modals = {
        memberForm: false,
        pinjamanForm: false,
        simpananForm: false,
        angsuranForm: false,
        confirmation: false,
      };
    },

    // Notifications
    addNotification: (
      state,
      action: PayloadAction<Omit<Notification, "id" | "read">>
    ) => {
      const newNotification: Notification = {
        ...action.payload,
        id: Date.now().toString(),
        read: false,
      };
      state.notifications.unshift(newNotification);
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(
        (n) => n.id !== action.payload
      );
    },
    markNotificationAsRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(
        (n) => n.id === action.payload
      );
      if (notification) {
        notification.read = true;
      }
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },

    // Loading states
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.global = action.payload;
    },
    setMembersLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.members = action.payload;
    },
    setPinjamanLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.pinjaman = action.payload;
    },
    setSimpananLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.simpanan = action.payload;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  openModal,
  closeModal,
  closeAllModals,
  addNotification,
  removeNotification,
  markNotificationAsRead,
  clearNotifications,
  setGlobalLoading,
  setMembersLoading,
  setPinjamanLoading,
  setSimpananLoading,
} = uiSlice.actions;

export default uiSlice.reducer;
