import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState, User } from "../types";

// Helper function untuk convert date ke string
const dateToString = (date: Date): string => date.toISOString();

// Load initial state dari localStorage
const loadInitialState = (): AuthState => {
  try {
    const saved = localStorage.getItem("authState");
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        loading: false,
        error: null,
      };
    }
  } catch (error) {
    console.error("Error loading auth state:", error);
  }

  return {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  };
};

const initialState: AuthState = loadInitialState();

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    loginSuccess: (state, action: PayloadAction<User>) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
      state.error = null;

      // Save to localStorage
      try {
        localStorage.setItem(
          "authState",
          JSON.stringify({
            user: action.payload,
            isAuthenticated: true,
          })
        );
      } catch (error) {
        console.error("Error saving auth state:", error);
      }
    },

    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.user = null;

      // Clear localStorage on failure
      try {
        localStorage.removeItem("authState");
      } catch (error) {
        console.error("Error clearing auth state:", error);
      }
    },

    logoutStart: (state) => {
      state.loading = true;
    },

    logoutSuccess: (state) => {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;

      // Clear localStorage
      try {
        localStorage.removeItem("authState");
      } catch (error) {
        console.error("Error clearing auth state:", error);
      }
    },

    logoutFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload,
          updatedAt: dateToString(new Date()),
        };

        // Update localStorage
        try {
          localStorage.setItem(
            "authState",
            JSON.stringify({
              user: state.user,
              isAuthenticated: true,
            })
          );
        } catch (error) {
          console.error("Error updating auth state:", error);
        }
      }
    },

    clearError: (state) => {
      state.error = null;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logoutStart,
  logoutSuccess,
  logoutFailure,
  updateUser,
  clearError,
  setLoading,
} = authSlice.actions;

export default authSlice.reducer;
