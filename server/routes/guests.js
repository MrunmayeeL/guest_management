const express = require('express');
const router = express.Router();
const Guest = require('../models/Guest');
const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid');

// GET ALL GUESTS ← this was missing!!!
router.get('/', async (req, res) => {
  try {
    const guests = await Guest.find();
    res.json(guests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new guest
router.post('/', async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const token = uuidv4();
    const guest = await Guest.create({ name, email, phone, token });
    res.json(guest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Generate QR code for guest
router.get('/:id/qrcode', async (req, res) => {
  try {
    const guest = await Guest.findById(req.params.id);
    if (!guest) return res.status(404).send('Guest not found');

    const dataUrl = await QRCode.toDataURL(
      `${process.env.BASE_URL}/api/guests/checkin/${guest.token}`
    );

    res.json({ qrCode: dataUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check-in by scanning QR
router.post('/checkin/:token', async (req, res) => {
  try {
    const guest = await Guest.findOne({ token: req.params.token });
    if (!guest) return res.status(404).json({ ok: false, message: 'Invalid QR code' });
    if (guest.checkedIn) return res.status(400).json({ ok: false, message: 'Already checked in' });

    guest.checkedIn = true;
    guest.checkInAt = new Date();
    await guest.save();

    const count = await Guest.countDocuments({ checkedIn: true });

    req.io.emit('guestCheckedIn', { guest, count });

    res.json({ ok: true, guest, count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/checkout/:token', async (req, res) => {
  try {
    const guest = await Guest.findOne({ token: req.params.token });
    if (!guest) return res.status(404).json({ ok: false, message: "Invalid token" });

    if (!guest.checkedIn)
      return res.status(400).json({ ok: false, message: "Guest has not checked in yet" });

    guest.checkedIn = false;
    guest.checkOutAt = new Date();
    await guest.save();

    req.io.emit("guestCheckedOut", guest);
    res.json({ ok: true, guest });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// send-email: send QR code to guest's email
const nodemailer = require('nodemailer');

router.post('/send-email/:id', async (req, res) => {
  try {
    const guest = await Guest.findById(req.params.id);
    if (!guest) return res.status(404).json({ ok: false, message: 'Guest not found' });
    if (!guest.email) return res.status(400).json({ ok: false, message: 'Guest has no email' });

    // generate QR data URL for guest check-in link
    const checkUrl = `${process.env.BASE_URL}/api/guests/checkin/${guest.token}`;
    const dataUrl = await QRCode.toDataURL(checkUrl);

    // create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || '465'),
      secure: (process.env.EMAIL_SECURE === 'true'),
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // convert dataURL -> buffer for attachment
    const base64Data = dataUrl.split(',')[1];
    const imgBuffer = Buffer.from(base64Data, 'base64');

    // send mail with embedded image (cid) and attachment
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: guest.email,
      subject: `Your QR for the event — ${guest.name}`,
      html: `
        <p>Hi ${guest.name || ''},</p>
        <p>Here is your unique QR code for event check-in. Please show this at the entrance.</p>
        <p><img src="cid:qrcode@event" alt="QR Code" /></p>
        <p>Or open this check-in link: <a href="${checkUrl}">${checkUrl}</a></p>
        <p>Thanks — Event Team</p>
      `,
      attachments: [
        {
          filename: 'qrcode.png',
          content: imgBuffer,
          cid: 'qrcode@event' // same cid as in html img src
        }
      ]
    };

    const info = await transporter.sendMail(mailOptions);

    // optional: include nodemailer preview url if using ethereal
    return res.json({ ok: true, info: info });
  } catch (err) {
    console.error('Send email error:', err);
    return res.status(500).json({ ok: false, error: err.message });
  }
});

// DELETE guest
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Guest.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ ok: false, message: 'Guest not found' });

    res.json({ ok: true, message: 'Guest deleted' });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});


module.exports = router;
