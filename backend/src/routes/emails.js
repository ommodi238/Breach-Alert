// routes/emails.js
import express from "express";
import ScannerService from "../services/scanner.js";

const router = express.Router();

// In-memory monitored emails are managed by ScannerService.monitored map

// GET /api/emails
router.get("/", (req, res) => {
  const data = ScannerService.getMonitoredArray();
  res.json(data);
});

// POST /api/emails
router.post("/", (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });

    // Prevent dup
    const existing = ScannerService.getMonitoredArray().find(e => e.email === email);
    if (existing) return res.status(400).json({ error: "Email already being monitored" });

    const added = ScannerService.addMonitored(email);
    res.json(added);
  } catch (error) {
    console.error("Add email error:", error);
    res.status(500).json({ error: "Failed to add email" });
  }
});

// DELETE /api/emails/:email
router.delete("/:email", (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email);
    const existing = ScannerService.getMonitoredArray().find(e => e.email === email);
    if (!existing) return res.status(404).json({ error: "Email not found" });

    ScannerService.removeMonitoredEmail(email);
    res.json({ success: true, message: "Email removed from monitoring" });
  } catch (error) {
    console.error("Remove email error:", error);
    res.status(500).json({ error: "Failed to remove email" });
  }
});

export default router;
