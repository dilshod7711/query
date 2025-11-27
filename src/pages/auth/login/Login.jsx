import React, { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../../../store/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const nameInputRef = useRef();
  const emailInputRef = useRef();
  const [loading, setLoading] = useState(false);

  function handleNavigate(e) {
    e.preventDefault();
    setLoading(true);

    const newLogin = {
      name: nameInputRef.current.value,
      email: emailInputRef.current.value,
    };

    dispatch(login(newLogin));

    setTimeout(() => {
      setLoading(false);
      navigate("/profile");
    }, 800);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleNavigate}
        className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8"
      >
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          Login
        </h1>

        <div className="flex flex-col gap-4">
          <input
            ref={nameInputRef}
            type="text"
            placeholder="Ismingizni kiriting"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <input
            ref={emailInputRef}
            type="email"
            placeholder="Emailni kiriting"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <button
            type="submit"
            className={`w-full py-3 rounded-lg text-white font-semibold transition-all ${
              loading
                ? "bg-indigo-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Yuborilmoqda...
              </div>
            ) : (
              "Kirish"
            )}
          </button>
        </div>

        <p className="text-center text-gray-600 mt-5 text-sm">
          Ro‘yxatdan o‘tmaganmisiz?
          <span className="text-indigo-600 hover:underline cursor-pointer">
            Register
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
