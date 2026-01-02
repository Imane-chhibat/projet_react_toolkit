import { useDispatch, useSelector } from "react-redux";
import { rentCar, returnCar } from "../features/carsSlice";
import {
  assignCarToClient,
  removeCarFromClient,
} from "../features/clientsSlice";

export default function CarsList() {
  const dispatch = useDispatch();
  const cars = useSelector(state => state.cars.list);
  const selectedClientId = useSelector(state => state.clients.selectedClientId);

  const handleRent = (carId) => {
    if (!selectedClientId) {
      alert("Veuillez sélectionner un client");
      return;
    }
    dispatch(rentCar(carId));
    dispatch(assignCarToClient({ clientId: selectedClientId, carId }));
  };

  const handleReturn = (carId) => {
    dispatch(returnCar(carId));
    dispatch(removeCarFromClient(selectedClientId));
  };

  return (
    <div>
      <h3>Voitures</h3>
      {cars.map(car => (
        <div key={car.id} style={{ margin: "8px", border: "1px solid gray", padding: "8px" }}>
          {car.brand} {car.model} — {car.status}
          {car.status === "available" ? (
            <button onClick={() => handleRent(car.id)}>Louer</button>
          ) : (
            <button onClick={() => handleReturn(car.id)}>Retour</button>
          )}
        </div>
      ))}
    </div>
  );
}
