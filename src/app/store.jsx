import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counterSlice";
import authSlice from "../features/authSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authSlice,
  },
});
