import React from "react";
import { useAuthContext } from "../contexts/AuthApi";
import { Navigate } from "react-router-dom";
import Loader from "../Loader";
function Guest({ children }) {
  const { isLogged, userInfos, loading } = useAuthContext();
  if (loading) return <p>Loading ...</p>;
  if (isLogged && userInfos) {
    switch (userInfos.role_id) {
      case 1:
        return <Navigate to="/" />;
      case 2:
        return <Navigate to="/doctor" />;
      case 3:
        return <Navigate to="/admin" />;
    }
  }
  return children;
}

export default Guest;
