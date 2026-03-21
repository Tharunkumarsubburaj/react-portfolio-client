import { configureStore } from "@reduxjs/toolkit";
import adminLoginReducer from "../pages/features/adminLoginSlice";
import contactReducer from "../pages/features/contactSlice";
import projectReducer from "../pages/features/projectSlice"

export const store = configureStore({
  reducer: {
    admin: adminLoginReducer,
    contact: contactReducer,
    project: projectReducer,
  },
});

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
