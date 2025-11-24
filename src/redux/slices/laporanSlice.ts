import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  LaporanState,
  LaporanNeraca,
  LaporanLabaRugi,
  LaporanCashflow,
} from "../types";

const initialState: LaporanState = {
  neraca: null,
  labaRugi: null,
  cashflow: null,
  loading: false,
  error: null,
  periode: {
    start: new Date(new Date().getFullYear(), new Date().getMonth(), 1), // First day of current month
    end: new Date(),
  },
};

const laporanSlice = createSlice({
  name: "laporan",
  initialState,
  reducers: {
    // Loading states
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    // Set reports
    setNeraca: (state, action: PayloadAction<LaporanNeraca>) => {
      state.neraca = action.payload;
      state.loading = false;
      state.error = null;
    },

    setLabaRugi: (state, action: PayloadAction<LaporanLabaRugi>) => {
      state.labaRugi = action.payload;
      state.loading = false;
      state.error = null;
    },

    setCashflow: (state, action: PayloadAction<LaporanCashflow>) => {
      state.cashflow = action.payload;
      state.loading = false;
      state.error = null;
    },

    // Set periode
    setPeriode: (state, action: PayloadAction<{ start: Date; end: Date }>) => {
      state.periode = action.payload;
    },

    // Clear reports
    clearReports: (state) => {
      state.neraca = null;
      state.labaRugi = null;
      state.cashflow = null;
      state.error = null;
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
  setNeraca,
  setLabaRugi,
  setCashflow,
  setPeriode,
  clearReports,
  setError,
  clearError,
} = laporanSlice.actions;

export default laporanSlice.reducer;
