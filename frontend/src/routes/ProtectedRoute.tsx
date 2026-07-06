import { Navigate, Outlet } from "react-router-dom";
import { useMe } from "../hooks/useMe";

export default function ProtectedRoute() {
  const { data: user, isLoading } = useMe();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}