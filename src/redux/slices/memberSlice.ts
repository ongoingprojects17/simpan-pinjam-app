import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { MemberState, Member, MemberFormData } from "../types";

const initialState: MemberState = {
  members: [],
  selectedMember: null,
  loading: false,
  error: null,
  filters: {
    status: "",
    search: "",
  },
};

const memberSlice = createSlice({
  name: "members",
  initialState,
  reducers: {
    // Loading states
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    // Members CRUD
    setMembers: (state, action: PayloadAction<Member[]>) => {
      state.members = action.payload;
      state.loading = false;
      state.error = null;
    },

    addMember: (state, action: PayloadAction<Member>) => {
      state.members.unshift(action.payload);
      state.error = null;
    },

    updateMember: (state, action: PayloadAction<Member>) => {
      const index = state.members.findIndex((m) => m.id === action.payload.id);
      if (index !== -1) {
        state.members[index] = action.payload;
      }
      state.error = null;
    },

    deleteMember: (state, action: PayloadAction<string>) => {
      state.members = state.members.filter((m) => m.id !== action.payload);
      state.error = null;
    },

    // Selection
    setSelectedMember: (state, action: PayloadAction<Member | null>) => {
      state.selectedMember = action.payload;
    },

    // Filters
    setFilter: (
      state,
      action: PayloadAction<{
        key: keyof MemberState["filters"];
        value: string;
      }>
    ) => {
      state.filters[action.payload.key] = action.payload.value;
    },

    clearFilters: (state) => {
      state.filters = {
        status: "",
        search: "",
      };
    },

    // Error handling
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },

    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setMembers,
  addMember,
  updateMember,
  deleteMember,
  setSelectedMember,
  setFilter,
  clearFilters,
  setError,
  clearError,
} = memberSlice.actions;

export default memberSlice.reducer;
