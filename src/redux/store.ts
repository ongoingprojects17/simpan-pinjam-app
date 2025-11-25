import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

import authReducer from "./slices/authSlice";
import membersReducer from "./slices/memberSlice";
import pinjamanReducer from "./slices/pinjamanSlice";
import simpananReducer from "./slices/simpananSlice";
import laporanReducer from "./slices/laporanSlice";
import uiReducer from "./slices/uiSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  members: membersReducer,
  pinjaman: pinjamanReducer,
  simpanan: simpananReducer,
  laporan: laporanReducer,
  ui: uiReducer,
});

const persistConfig = {
  key: "sppRoot123@",
  storage,
  whitelist: ["auth", "members", "pinjaman", "simpanan"], // pilih slice yang mau dipersist
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
