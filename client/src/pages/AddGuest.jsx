import { useState } from "react";
import { createGuest } from "../api/guests";
import Guest from "../classes/Guest";

export default function AddGuest() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guest, setGuest] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) return alert("Please enter a name.");
    if (!email.trim()) return alert("Please enter an email.");

    const res = await createGuest({ name, email });
    setGuest(new Guest(res.data)); // ← OOP Instance
  };

  return (
    <div className="container page" style={{ textAlign: "center" }}>
      <h1 style={{ fontSize: "34px", marginBottom: "25px" }}>
        🌸 Add a New Guest
      </h1>

      <p style={{ fontSize: "17px", color: "#5a189a", marginBottom: "30px" }}>
        Enter guest details to generate their QR code.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{ maxWidth: "450px", margin: "auto", textAlign: "left" }}
      >
        <label style={{ fontWeight: "600", color: "#4a0072" }}>Guest Name</label>
        <input
          type="text"
          placeholder="Ex: John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label style={{ fontWeight: "600", color: "#4a0072" }}>Guest Email</label>
        <input
          type="email"
          placeholder="Ex: john@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit" style={{ width: "100%", marginTop: "5px" }}>
          ➕ Add Guest
        </button>
      </form>

      {guest && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            borderRadius: "16px",
            background: "rgba(255,255,255,0.6)",
            boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
            backdropFilter: "blur(8px)",
            animation: "fadeIn 0.7s ease"
          }}
        >
          <h2 style={{ color: "#4a0072" }}>🎉 Guest Added!</h2>
          <p style={{ fontSize: "18px", marginTop: "10px" }}>
            {guest.fullName()} <br />
            <span style={{ fontSize: "15px", color: "#6a00b9" }}>
              {guest.email}
            </span>
          </p>

          <a
            href={`/qr/${guest.id}`}
            style={{
              display: "inline-block",
              marginTop: "15px",
              padding: "12px 20px",
              background: "linear-gradient(90deg,#7209b7,#b5179e)",
              borderRadius: "12px",
              color: "white",
              textDecoration: "none",
              fontWeight: "600",
              transition: "0.2s"
            }}
          >
            🎟 View QR Code
          </a>
        </div>
      )}
    </div>
  );
}
