const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const dotenv = require("dotenv");
const morgan = require("morgan");

dotenv.config();
const app = express();

// Log all HTTP requests
app.use(morgan("combined"));

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "https://catersphere.vercel.app",
      "http://192.168.108.125",
      "https://catersphere.shivamjaiswal.in",
    ], // Allow only frontend domain
    credentials: true, // Allow cookies and authentication headers
  }),
);

// app.use(cors({
//   origin: 'https://catersphere.vercel.app',
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   credentials: true,   // if you are sending cookies or authentication
// }));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

app.use(express.json());
app.use(require("cookie-parser")());
app.use(bodyParser.json());

// Import routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const catererRoutes = require("./routes/catererRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

// Use routes
app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.use("/caterer", catererRoutes);
app.use("/reviews", reviewRoutes);
app.use("/bookings", bookingRoutes);
app.use("/payments", paymentRoutes);

module.exports = app;
