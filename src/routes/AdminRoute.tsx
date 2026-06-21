import type { JSX } from "react/jsx-runtime";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROLES } from "../config/roles";

export default function AdminRoute({
  children,
}: {
  children: JSX.Element;
}) {
  const { role } = useAuth();

  if (role !== ROLES.ADMIN) {
    return <Navigate to="/" replace />;
  }

  return children;
}