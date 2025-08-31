import React from "react";
import { useAuthContext } from "../contexts/AuthApi";
import { Navigate } from "react-router-dom";

function IsPatient({ children }) {
  const { userInfos, loading } = useAuthContext();
  if (loading) return <p>Loading...</p>;
  if (!userInfos) {
    return <Navigate to="/login" replace />;
  }
  if (userInfos.role_id !== 1) {
    switch (userInfos.role_id) {
      case 2:
        return <Navigate to="/doctor" />;
      case 3:
        return <Navigate to="/admin" />;
      default:
        return <Navigate to="/" />;
    }
  }
  return children;
}

export default IsPatient;
