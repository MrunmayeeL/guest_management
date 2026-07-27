const mongoose = require('mongoose');

const GuestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  phone: String,
  token: { type: String, required: true, unique: true },
  checkedIn: { type: Boolean, default: false },
  checkInAt: { type: Date, default: null },
}, { timestamps: true });

module.exports = mongoose.model('Guest', GuestSchema);
