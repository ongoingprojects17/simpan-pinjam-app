import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { updateUser } from "../../redux/slices/authSlice";

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  // Update last login time on app start
  useEffect(() => {
    if (user) {
      dispatch(updateUser({ lastLogin: new Date() }));
    }
  }, [dispatch, user]);

  return <>{children}</>;
};
