import { Navigate } from "react-router-dom";
import useAuthCheck from "./Hooks/useAuthCheck";


const ProtectedRoute = ({ children }) => {
  const { loading, isAuth } = useAuthCheck();

  if (loading) return <h2>Checking Authentication...</h2>;

  if (!isAuth) return <Navigate to="/dashboard" replace />;

  return children;
};

export default ProtectedRoute;
