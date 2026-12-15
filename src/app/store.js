import { configureStore } from "@reduxjs/toolkit";
import leaveReducer from "../features/leave/leaveSlice";

export const store = configureStore({
  reducer: {
    leave: leaveReducer,
  },
});