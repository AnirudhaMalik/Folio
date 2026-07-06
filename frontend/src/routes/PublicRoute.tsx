import { Navigate } from "react-router-dom";
import { useMe } from "../hooks/useMe";

interface Props {
  children: React.ReactNode;
}

export default function PublicRoute({ children }: Props) {
  const { data: user, isLoading } = useMe();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
