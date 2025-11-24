// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/database.js";
import authRouter from "./routes/auth.js";
import emailsRouter from "./routes/emails.js";
import scansRouter from "./routes/scans.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB (users only)
connectDB();

// Routes
app.use("/api/auth", authRouter);
app.use("/api/emails", emailsRouter);
app.use("/api/scans", scansRouter);

// Root check
app.get("/", (req, res) => {
  res.json({ message: "BreachAlert API running" });
});

// API base check
app.get("/api", (req, res) => {
  res.json({ message: "BreachAlert API base route active" });
});

// Basic health endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "BreachAlert mock backend running",
    mode: "in-memory emails, MongoDB users"
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📌 Health: http://localhost:${PORT}/api/health`);
});
