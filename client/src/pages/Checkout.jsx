import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect } from "react";
import axios from "axios";

export default function Checkout() {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner("qr-checkout", {
      fps: 10,
      qrbox: 250,
    });

    scanner.render(async (decodedText) => {
      try {
        const token = decodedText.split("/").pop();
        const API = process.env.REACT_APP_API_URL;

        await axios.post(`${API}/guests/checkout/${token}`);
        alert("🔵 Guest Checked OUT!");

      } catch (err) {
        if (err.response?.status === 404) alert("❌ Invalid QR");
        else if (err.response?.status === 400) alert("⚠️ Guest not checked in");
        else alert("❌ Server error");
      }
    });

    return () => scanner.clear();
  }, []);

  return (
    <div className="container">
      <h1>📤 Guest Check-Out</h1>
      <p>Scan a guest QR to check them OUT.</p>

      <div id="qr-checkout" style={{ width: "300px", margin: "20px auto" }}></div>
    </div>
  );
}
