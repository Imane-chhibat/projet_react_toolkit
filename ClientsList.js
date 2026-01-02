import { useDispatch, useSelector } from "react-redux";
import { selectClient } from "../features/clientsSlice";

export default function ClientsList() {
  const dispatch = useDispatch();
  const clients = useSelector(state => state.clients.list);
  const selectedClientId = useSelector(state => state.clients.selectedClientId);

  return (
    <div>
      <h3>Clients</h3>
      {clients.map(client => (
        <div
          key={client.id}
          onClick={() => dispatch(selectClient(client.id))}
          style={{
            padding: "8px",
            margin: "5px",
            border: "1px solid gray",
            background: client.id === selectedClientId ? "#ddd" : "#fff",
            cursor: "pointer",
          }}
        >
          {client.fullName}
        </div>
      ))}
    </div>
  );
}
