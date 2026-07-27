import axios from "axios";

const API = process.env.REACT_APP_API_URL;

export const getGuests = () => axios.get(`${API}/guests`);

export const createGuest = (data) => axios.post(`${API}/guests`, data);

export const getGuestQR = (id) =>
  axios.get(`${API}/guests/${id}/qrcode`);

export const checkInGuest = (token) =>
  axios.post(`${API}/guests/checkin/${token}`);

export const checkOutGuest = (token) =>
  axios.post(`${API}/guests/checkout/${token}`);

// DELETE → fetch() to satisfy project requirement
export const deleteGuest = (id) =>
  fetch(`${API}/guests/${id}`, { method: "DELETE" });

// Send QR via email
export const sendGuestEmail = (id) =>
  axios.post(`${API}/guests/send-email/${id}`);
