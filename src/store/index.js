import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../store/authSlice";
import productSlice from "../store/productSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    product: productSlice,
  },
});
