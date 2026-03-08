const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const leaveRoutes = require("./routes/leave");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/leaves", leaveRoutes);

app.get("/api/health", (req, res) => res.json({ status: "OK" }));

app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ success: false, message: err.message || "Internal Server Error" });
});

module.exports = app;
