import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    {
      id: 101,
      fullName: "Ahmed Ben Ali",
      phone: "0612345678",
      licenseNumber: "MA987654",
      activeRentalCarId: null,
    },
    {
      id: 102,
      fullName: "rami alami",
      phone: "0634568712",
      licenseNumber: "MA236541",
      activeRentalCarId: null,
    },
  ],
  selectedClientId: null,
};

const clientsSlice = createSlice({
  name: "clients",
  initialState,
  reducers: {
    selectClient: (state, action) => {
      state.selectedClientId = action.payload;
    },
    assignCarToClient: (state, action) => {
      const { clientId, carId } = action.payload;
      const client = state.list.find(c => c.id === clientId);
      if (client) client.activeRentalCarId = carId;
    },
    removeCarFromClient: (state, action) => {
      const client = state.list.find(c => c.id === action.payload);
      if (client) client.activeRentalCarId = null;
    },
  },
});

export const {
  selectClient,
  assignCarToClient,
  removeCarFromClient,
} = clientsSlice.actions;

export default clientsSlice.reducer;
