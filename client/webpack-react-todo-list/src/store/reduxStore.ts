import { configureStore, createSlice } from "@reduxjs/toolkit";

enum ActionType {
  SetCounter,
}

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    count: 0,
  },
  reducers: {
    setCounter(state, { payload }) {
      state.count = payload;
    },
  },
});

const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});

export const { setCounter: setCounterAction } = counterSlice.actions;
export default store;
