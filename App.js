import ClientsList from "./componant/ClientsList";
import CarsList from "./componant/CarsList";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Gestion Location de Voitures</h2>
      <ClientsList />
      <CarsList />
    </div>
  );
}
