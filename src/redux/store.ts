import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import membersReducer from "./slices/memberSlice";
import pinjamanReducer from "./slices/pinjamanSlice";
import simpananReducer from "./slices/simpananSlice";
import laporanReducer from "./slices/laporanSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    members: membersReducer,
    pinjaman: pinjamanReducer,
    simpanan: simpananReducer,
    laporan: laporanReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
        ignoredPaths: ["register"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
