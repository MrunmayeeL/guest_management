import { useEffect, useState } from "react";
import { getGuests, deleteGuest } from "../api/guests";
import { io } from "socket.io-client";
import Guest from "../classes/Guest";

export default function Dashboard() {
  const [guests, setGuests] = useState([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    loadGuests();

    const socket = io("http://localhost:3001");

    socket.on("guestCheckedIn", () => loadGuests());
    socket.on("guestCheckedOut", () => loadGuests());

    return () => socket.disconnect();
  }, []);

  const loadGuests = async () => {
    const res = await getGuests();

    const converted = res.data.map((g) => new Guest(g)); // OOP
    setGuests(converted);

    setCount(converted.filter((g) => g.isCheckedIn()).length);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this guest permanently?")) return;
    await deleteGuest(id);
    loadGuests();
  };

  return (
    <div className="container page" style={{ textAlign: "center" }}>
      <h1>📊 Dashboard</h1>

      <p><strong>Total Guests:</strong> {guests.length}</p>
      <p><strong>Checked In:</strong> {count}</p>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>QR</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {guests.map((g) => (
            <tr key={g.id}>
              <td>{g.fullName()}</td>
              <td>{g.getStatus()}</td>
              <td>
                <a href={`/qr/${g.id}`} style={{ color: "#4a0072" }}>
                  View QR
                </a>
              </td>
              <td>
                <button
                  onClick={() => handleDelete(g.id)}
                  style={{
                    background: "red",
                    borderRadius: "10px",
                    padding: "6px 12px",
                    color: "white"
                  }}
                >
                  🗑 Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
