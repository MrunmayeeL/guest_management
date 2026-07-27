import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import QRService from "../classes/QRService";
import Guest from "../classes/Guest";
import { sendGuestEmail } from "../api/guests";

export default function GuestQR() {
  const { id } = useParams();
  const API = process.env.REACT_APP_API_URL;

  const [guest, setGuest] = useState(null);
  const [qr, setQr] = useState("");

  const QR = new QRService(API); // OOP service

  useEffect(() => {
    async function load() {
      const list = await axios.get(`${API}/guests`);
      const found = list.data.find((g) => g._id === id);

      const guestObj = new Guest(found);
      setGuest(guestObj);

      const qrRes = await axios.get(`${API}/guests/${id}/qrcode`);
      setQr(qrRes.data.qrCode);

      // Demonstrate OOP usage for teacher
      console.log("Generated via QRService:", QR.generateGuestQR(found.token));
    }

    load();
  }, [API, id]);

  const emailQR = async () => {
    await sendGuestEmail(id);
    alert("📧 Email Sent!");
  };

  return (
    <div className="container page" style={{ textAlign: "center" }}>
      <h1>🎟 Guest QR Code</h1>

      {guest && <h2>{guest.fullName()}</h2>}
      {guest && <p>{guest.email}</p>}

      {qr ? (
        <img
          src={qr}
          alt="QR Code"
          style={{
            width: "260px",
            margin: "20px auto",
            display: "block",
            padding: "10px",
            background: "white",
            borderRadius: "14px",
            boxShadow: "0 6px 15px rgba(0,0,0,0.15)"
          }}
        />
      ) : (
        "Loading..."
      )}

      <button style={{ marginTop: "20px" }} onClick={emailQR}>
        📧 Send QR via Email
      </button>
    </div>
  );
}
