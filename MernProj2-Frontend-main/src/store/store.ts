import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import productSlice from "./productSlice";
import cartSlice from "./cartSlice";
import orderSlice from "./checkoutSlice";
import categorySlice from "./adminCategorySlice";
import userSlice from "./adminUserSlice";
import adminProductSlice from "./adminProductSlice";

const store = configureStore({
  reducer: {
    auth: authSlice,
    products: productSlice,
    cart: cartSlice,
    checkout: orderSlice,
    category: categorySlice,
    user: userSlice,
    adminProducts: adminProductSlice,
  },
});

export default store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
