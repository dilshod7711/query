import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logOut } from "../../store/authSlice";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleLogout() {
    dispatch(logOut());
    navigate("/login");
  }

  return (
    <div className="min-h-screen flex bg-gray-100">
      <div className="w-80 bg-white shadow-xl  p-8 flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center text-white text-3xl font-bold shadow-md">
          {user.name?.charAt(0).toUpperCase()}
        </div>

        <h1 className="mt-4 text-xl font-semibold text-gray-800">
          {user.name}
        </h1>
        <p className="text-gray-500 text-sm">{user.email}</p>

        <button
          onClick={handleLogout}
          className="mt-6 w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium shadow"
        >
          Log Out
        </button>
      </div>

      {/* RIGHT SECTION (future dashboard content) */}
      <div className="flex-1 p-10">
        <h2 className="text-2xl font-bold text-gray-800">
          Dashboard kontent joyi
        </h2>

        <p className="mt-2 text-gray-600">
          Bu bo‘limga keyinchalik statistikalar, settings, bannerlar yoki boshqa
          sahifalar qo‘shilsa bo‘ladi.
        </p>
      </div>
    </div>
  );
};

export default Profile;
