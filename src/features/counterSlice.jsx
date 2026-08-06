import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    count: 0,
  },
  reducers: {
    increament: (state) => {
      state.count++;
    },
    decreament: (state) => {
      state.count--;
    },
    increamentByVale: (state, action) => {
      state.count += Number(action.payload);
    },
  },
});

export const { increament, decreament, increamentByVale } =
  counterSlice.actions;
export default counterSlice.reducer;
