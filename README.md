# Guest Management & QR Event Check-in System

A real-time, end-to-end guest management and automated event check-in/checkout web application. The project generates unique QR codes for registered guests, allows email invitations with embedded QR codes, and supports instant checking in/out of guests by scanning their QR codes.

---

## 🚀 Features

- **Guest Registration & Management**: Add, view, and delete event guests.
- **QR Code Generation**: Instantly generates unique QR codes for guest check-in.
- **Automated Emailing**: Integrates with SMTP (e.g., Gmail) to send QR codes directly to the guests' email addresses.
- **Real-Time Check-In/Check-Out**: Supports instant checking in and out via token endpoints.
- **Live Dashboard Tracker**: Built-in real-time socket communication to show active guest counts and check-in updates live.
- **Clean Responsive UI**: Modern dashboard with visual tables, state management, and intuitive layouts.

---

## 🛠️ Tech Stack

- **Frontend**: React (Create React App), Context API, CSS (Modern styling system), Socket.io-client.
- **Backend**: Node.js, Express, Socket.io, Mongoose (MongoDB).
- **Other Utilities**: Nodemailer (Email integration), QR Code (QR generation), PDFKit (PDF generation support), UUID (Unique token generation).

---

## 📁 Repository Structure

```text
event_checking/
├── client/                 # React Frontend application
│   ├── public/             # Static public assets
│   └── src/                # Components, pages, hooks, state, etc.
│       ├── api/            # API integration modules
│       ├── classes/        # Helper service classes
│       ├── components/     # Reusable UI components (Navbar, GuestTable, Loader, QRModal)
│       ├── context/        # Global React context state (GuestContext)
│       ├── hooks/          # React custom hooks (useSocket)
│       └── pages/          # Page layouts (Dashboard, AddGuest, Scanner, Checkout, GuestQR)
├── server/                 # Node.js/Express Backend application
│   ├── models/             # Mongoose schemas (Guest model)
│   └── routes/             # REST API routes (guests routes)
├── .gitignore              # Project-wide Git ignore rules
└── README.md               # Main project documentation
```

---

## ⚙️ Configuration & Setup

### Prerequisites

- Node.js (v16+)
- npm
- MongoDB URI (local or MongoDB Atlas cluster)

### Backend Configuration

1. Navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Install server-side dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file inside the `server/` directory and configure the environment variables:
   ```env
   PORT=3001
   MONGO_URI=your_mongodb_connection_uri
   BASE_URL=http://localhost:3001
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=465
   EMAIL_SECURE=true
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_app_password
   EMAIL_FROM="Event Team <your_email@gmail.com>"
   ```

### Frontend Configuration

1. Navigate to the `client/` directory:
   ```bash
   cd ../client
   ```
2. Install client-side dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file inside the `client/` directory and configure the API URL:
   ```env
   REACT_APP_API_URL=http://localhost:3001/api
   ```

---

## 🏃 Running the Application

### 1. Start the Backend Server
From the root directory:
```bash
cd server
npm start   # Or node app.js
```
The server will start on [http://localhost:3001](http://localhost:3001).

### 2. Start the Frontend Dev Server
In a new terminal window, from the root directory:
```bash
cd client
npm start
```
The application will open automatically at [http://localhost:3000](http://localhost:3000).

---

## 🛡️ License

This project is licensed under the ISC License.
