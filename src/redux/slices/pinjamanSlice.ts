import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  PinjamanState,
  Pinjaman,
  Angsuran,
  PinjamanFormData,
} from "../types";

const initialState: PinjamanState = {
  pinjaman: [],
  angsuran: [],
  selectedPinjaman: null,
  loading: false,
  error: null,
  filters: {
    status: "",
    search: "",
  },
};

const pinjamanSlice = createSlice({
  name: "pinjaman",
  initialState,
  reducers: {
    // Loading states
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    // Pinjaman CRUD
    setPinjaman: (state, action: PayloadAction<Pinjaman[]>) => {
      state.pinjaman = action.payload;
      state.loading = false;
      state.error = null;
    },

    addPinjaman: (state, action: PayloadAction<Pinjaman>) => {
      state.pinjaman.unshift(action.payload);
      state.error = null;
    },

    updatePinjaman: (state, action: PayloadAction<Pinjaman>) => {
      const index = state.pinjaman.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.pinjaman[index] = action.payload;
      }
      state.error = null;
    },

    deletePinjaman: (state, action: PayloadAction<string>) => {
      state.pinjaman = state.pinjaman.filter((p) => p.id !== action.payload);
      state.error = null;
    },

    // Angsuran management
    setAngsuran: (state, action: PayloadAction<Angsuran[]>) => {
      state.angsuran = action.payload;
    },

    addAngsuran: (state, action: PayloadAction<Angsuran>) => {
      state.angsuran.unshift(action.payload);
      state.error = null;
    },

    updateAngsuran: (state, action: PayloadAction<Angsuran>) => {
      const index = state.angsuran.findIndex((a) => a.id === action.payload.id);
      if (index !== -1) {
        state.angsuran[index] = action.payload;
      }
      state.error = null;
    },

    // Selection
    setSelectedPinjaman: (state, action: PayloadAction<Pinjaman | null>) => {
      state.selectedPinjaman = action.payload;
    },

    // Filters
    setFilter: (
      state,
      action: PayloadAction<{
        key: keyof PinjamanState["filters"];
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
  setPinjaman,
  addPinjaman,
  updatePinjaman,
  deletePinjaman,
  setAngsuran,
  addAngsuran,
  updateAngsuran,
  setSelectedPinjaman,
  setFilter,
  clearFilters,
  setError,
  clearError,
} = pinjamanSlice.actions;

export default pinjamanSlice.reducer;
