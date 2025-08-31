import { Navigate, useLocation } from "react-router-dom";
import { useAuthContext } from "../contexts/AuthApi";

const IsPatient = ({ children }) => {
  const location = useLocation();
  const { isLogged, userInfos } = useAuthContext();
  if (!isLogged)
    return <Navigate to="/login" replace state={{ from: location }} />;
  if (userInfos.role_id !== 1) return <Navigate to="/" />;
  return children;
};

export default IsPatient;
