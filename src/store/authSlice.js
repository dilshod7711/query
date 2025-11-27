import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: JSON.parse(localStorage.getItem("users")) || null,
    isAuth: JSON.parse(localStorage.getItem("isAuth")) || false,
  },
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuth = true;

      localStorage.setItem("users", JSON.stringify(action.payload));
      localStorage.setItem("isAuth", true);
    },
    logOut: (state) => {
      state.user = null;
      state.isAuth = false;
      localStorage.removeItem("users");
      localStorage.removeItem("isAuth");
    },
  },
});
export const { login, logOut } = authSlice.actions;
export default authSlice.reducer;
