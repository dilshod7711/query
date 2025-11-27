import React from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/home/Home";
import HomeDetail from "./pages/home/homeDetail/HomeDetail";
import Products from "./components/products/Products";
import Login from "./pages/auth/login/Login";
import PrivateLogin from "./pages/auth/privateLogin/PrivateLogin";
import Profile from "./pages/profile/Profile";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route element={<PrivateLogin />}>
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/:id" element={<HomeDetail />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
