import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    {
      id: 1,
      brand: "Toyota",
      model: "Yaris",
      year: 2021,
      pricePerDay: 40,
      status: "available",
      plateNumber: "12345-A-6",
    },
    {
      id: 2,
      brand: "BMW",
      model: "G34",
      year: 2022,
      pricePerDay: 35,
      status: "available",
      plateNumber: "67890-B-3",
    },
  ],
  selectedCarId: null,
};

const carsSlice = createSlice({
  name: "cars",
  initialState,
  reducers: {
    rentCar: (state, action) => {
      const car = state.list.find(c => c.id === action.payload);
      if (car) car.status = "rented";
    },
    returnCar: (state, action) => {
      const car = state.list.find(c => c.id === action.payload);
      if (car) car.status = "available";
    },
  },
});

export const { rentCar, returnCar } = carsSlice.actions;
export default carsSlice.reducer;
