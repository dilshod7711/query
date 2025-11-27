import React from "react";
import { useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";

const Header = () => {
  const { isAuth, user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const linkClasses = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-medium transition-colors ${
      isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <header className="w-full bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <div
          className="text-2xl font-bold text-indigo-600 cursor-pointer"
          onClick={() => navigate("/")}
        >
          MyApp
        </div>

        <nav className="flex items-center gap-4">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>
          <NavLink to="/products" className={linkClasses}>
            Products
          </NavLink>

          {isAuth ? (
            <NavLink
              to="/profile"
              className="px-4 py-2 rounded-lg bg-gray-100 text-gray-800 font-medium"
            >
              {user.name}
            </NavLink>
          ) : (
            <NavLink to="/login" className={linkClasses}>
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
