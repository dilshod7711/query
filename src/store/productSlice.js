import { createSlice } from "@reduxjs/toolkit";

const savedProducts = JSON.parse(localStorage.getItem("products")) || [];

const productSlice = createSlice({
  name: "product",
  initialState: {
    products: savedProducts,
  },
  reducers: {
    deleteProduct: (state, action) => {
      state.products = state.products.filter((p) => p.id !== action.payload);
      localStorage.setItem("products", JSON.stringify(state.products));
    },
  },
});

export const { deleteProduct } = productSlice.actions;
export default productSlice.reducer;
