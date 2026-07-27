import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect } from "react";
import { checkInGuest } from "../api/guests";

export default function Scanner() {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner("qr-reader", {
      fps: 10,
      qrbox: 250,
    });

    scanner.render(async (decoded) => {
      const token = decoded.split("/").pop();
      await checkInGuest(token);
      alert("🟢 Guest Checked In!");
    });

    return () => scanner.clear();
  }, []);

  return (
    <div className="container">
      <h1>📷 Check-In Scanner</h1>
      <p>Scan the guest QR code.</p>

      <div id="qr-reader" style={{ width: "300px" , margin: "20px auto"}}></div>
    </div>
  );
}
