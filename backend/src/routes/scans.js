// routes/scans.js
import express from "express";
import ScannerService from "../services/scanner.js";

const router = express.Router();

// POST /api/scans/scan
router.post("/scan", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, error: "Email is required" });

    const result = await ScannerService.performScan(email);

    // Keep monitored store updated (ScannerService.performScan already updates monitored)
    res.json({ success: true, data: result });
  } catch (error) {
    console.error("Scan error:", error);
    res.status(500).json({ success: false, error: "Scan failed" });
  }
});

// POST /api/scans/free-scan (public)
router.post("/free-scan", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, error: "Email is required" });

    const result = await ScannerService.performScan(email);
    res.json({ success: true, data: result });
  } catch (error) {
    console.error("Free scan error:", error);
    res.status(500).json({ success: false, error: "Scan failed" });
  }
});

export default router;
