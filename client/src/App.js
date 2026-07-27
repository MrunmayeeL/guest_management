import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AddGuest from "./pages/AddGuest";
import Scanner from "./pages/Scanner";
import GuestQR from "./pages/GuestQR";
import Checkout from "./pages/Checkout";
import Home from "./pages/Home";



function App() {
  return (
    <BrowserRouter>
    <nav className="navbar">
      <a href="/">Dashboard</a>
      <a href="/add">Add Guest</a>
      <a href="/scanner">Check-In</a>
      <a href="/checkout">Check-Out</a>
    </nav>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add" element={<AddGuest />} />
        <Route path="/scanner" element={<Scanner />} />
        <Route path="/qr/:id" element={<GuestQR />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/home" element={<Home />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
