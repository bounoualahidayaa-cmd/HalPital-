import { Navigate, useLocation } from "react-router-dom";
import { useAuthContext } from "../contexts/AuthApi";

const IsDoctor = ({ children }) => {
  const location = useLocation();

  const { isLogged, userInfos, loading } = useAuthContext();
  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (!isLogged)
    return <Navigate to="/login" replace state={{ from: location }} />;
  if (userInfos.role_id !== 2) {
    switch (userInfos.role_id) {
      case 1:
        return <Navigate to="/" />;
      case 3:
        return <Navigate to="/admin" />;
      default:
        return <Navigate to="/" />;
    }
  }

  return children;
};

export default IsDoctor;
