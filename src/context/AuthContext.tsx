import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

import { ROLES } from "../config/roles";

export type Role =
  (typeof ROLES)[keyof typeof ROLES];

interface AuthContextType {
  role: Role | null;
  loginAsCustomer: () => void;
  loginAsAdmin: () => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext =
  createContext<AuthContextType | null>(null);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [role, setRole] =
    useState<Role | null>(null);

  useEffect(() => {
    const savedRole =
      localStorage.getItem("role");

    if (
      savedRole === ROLES.ADMIN ||
      savedRole === ROLES.CUSTOMER
    ) {
      setRole(savedRole);
    }
  }, []);

  const loginAsCustomer = () => {
    setRole(ROLES.CUSTOMER);
    localStorage.setItem(
      "role",
      ROLES.CUSTOMER
    );
  };

  const loginAsAdmin = () => {
    setRole(ROLES.ADMIN);
    localStorage.setItem(
      "role",
      ROLES.ADMIN
    );
  };

  const logout = () => {
    setRole(null);
    localStorage.removeItem("role");
  };

  return (
    <AuthContext.Provider
      value={{
        role,
        loginAsCustomer,
        loginAsAdmin,
        logout,
        isAuthenticated: role !== null,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};