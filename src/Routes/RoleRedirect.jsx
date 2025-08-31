import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthContext } from "../contexts/AuthApi";

function RoleRedirect() {
  const { isLogged, userInfos } = useAuthContext();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogged) {
      navigate("/login", { replace: true, state: { from: location } });
      return;
    }

    switch (userInfos?.role_id) {
      case 1:
        navigate("/", { replace: true });
        break;
      case 2:
        navigate("/doctor", { replace: true });
        break;
      case 3:
        navigate("/admin", { replace: true });
        break;
      default:
        navigate("/login", { replace: true });
    }
  }, [isLogged, userInfos, location, navigate]);

  return null;
}

export default RoleRedirect;
