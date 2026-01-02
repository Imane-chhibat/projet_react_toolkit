import { configureStore } from "@reduxjs/toolkit";
import carsReducer from "./features/carsSlice";
import clientsReducer from "./features/clientsSlice";

export const store = configureStore({
  reducer: {
    cars: carsReducer,
    clients: clientsReducer,
  },
});
