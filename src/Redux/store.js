import { configureStore } from "@reduxjs/toolkit";
import TaskReducer from "./slices/TaskSlice.js";


export const store = configureStore({
  reducer: {
    task: TaskReducer,
  },
});
