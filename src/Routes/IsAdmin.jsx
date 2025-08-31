import { Navigate } from "react-router-dom";
import { useAuthContext } from "../contexts/AuthApi";

const IsAdmin = ({ children }) => {
  const { isLogged, userInfos } = useAuthContext();
  if (!isLogged) return <Navigate to="/login" />;
  if (userInfos.role_id !== 3) {
    switch (userInfos.role_id) {
      case 1:
        return <Navigate to="/" />;
      case 2:
        return <Navigate to="/doctor" />;
      default:
        return <Navigate to="/" />;
    }
  }
  return children;
};

export default IsAdmin;
