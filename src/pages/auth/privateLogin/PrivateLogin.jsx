import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const PrivateLogin = () => {
  const { isAuth, user } = useSelector((state) => state.auth);

  if (!isAuth && !user) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export default PrivateLogin;
