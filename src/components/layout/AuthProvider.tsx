import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { updateUser } from "../../redux/slices/authSlice";

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      dispatch(updateUser({ lastLogin: new Date().toISOString() }));
    }
  }, [dispatch, user?.id]); // hanya trigger kalau user berubah

  return <>{children}</>;
};
