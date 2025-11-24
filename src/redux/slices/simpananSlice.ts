import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SimpananState, Simpanan, SimpananFormData } from "../types";

const initialState: SimpananState = {
  simpanan: [],
  saldo: 0,
  loading: false,
  error: null,
  filters: {
    jenis: "",
    tipe: "",
    search: "",
  },
};

const simpananSlice = createSlice({
  name: "simpanan",
  initialState,
  reducers: {
    // Loading states
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    // Simpanan CRUD
    setSimpanan: (state, action: PayloadAction<Simpanan[]>) => {
      state.simpanan = action.payload;
      state.saldo = action.payload.reduce((total, s) => {
        if (s.tipe === "setoran") return total + s.nominal;
        if (s.tipe === "penarikan") return total - s.nominal;
        return total;
      }, 0);
      state.loading = false;
      state.error = null;
    },

    addSimpanan: (state, action: PayloadAction<Simpanan>) => {
      state.simpanan.unshift(action.payload);

      // Update saldo
      if (action.payload.tipe === "setoran") {
        state.saldo += action.payload.nominal;
      } else if (action.payload.tipe === "penarikan") {
        state.saldo -= action.payload.nominal;
      }

      state.error = null;
    },

    updateSimpanan: (state, action: PayloadAction<Simpanan>) => {
      const index = state.simpanan.findIndex((s) => s.id === action.payload.id);
      if (index !== -1) {
        // Remove old amount from saldo
        const oldSimpanan = state.simpanan[index];
        if (oldSimpanan.tipe === "setoran") {
          state.saldo -= oldSimpanan.nominal;
        } else if (oldSimpanan.tipe === "penarikan") {
          state.saldo += oldSimpanan.nominal;
        }

        // Add new amount to saldo
        if (action.payload.tipe === "setoran") {
          state.saldo += action.payload.nominal;
        } else if (action.payload.tipe === "penarikan") {
          state.saldo -= action.payload.nominal;
        }

        state.simpanan[index] = action.payload;
      }
      state.error = null;
    },

    deleteSimpanan: (state, action: PayloadAction<string>) => {
      const simpanan = state.simpanan.find((s) => s.id === action.payload);
      if (simpanan) {
        // Remove from saldo
        if (simpanan.tipe === "setoran") {
          state.saldo -= simpanan.nominal;
        } else if (simpanan.tipe === "penarikan") {
          state.saldo += simpanan.nominal;
        }

        state.simpanan = state.simpanan.filter((s) => s.id !== action.payload);
      }
      state.error = null;
    },

    // Saldo management
    updateSaldo: (state, action: PayloadAction<number>) => {
      state.saldo = action.payload;
    },

    // Filters
    setFilter: (
      state,
      action: PayloadAction<{
        key: keyof SimpananState["filters"];
        value: string;
      }>
    ) => {
      state.filters[action.payload.key] = action.payload.value;
    },

    clearFilters: (state) => {
      state.filters = {
        jenis: "",
        tipe: "",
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
  setSimpanan,
  addSimpanan,
  updateSimpanan,
  deleteSimpanan,
  updateSaldo,
  setFilter,
  clearFilters,
  setError,
  clearError,
} = simpananSlice.actions;

export default simpananSlice.reducer;
