// services/scanner.js
// Mock scanner service that returns consistent scan results
class ScannerService {
  constructor() {
    this.monitored = new Map(); // email -> monitored metadata
    this.mockBreaches = [
      {
        name: "Adobe",
        title: "Adobe Breach 2013",
        breachDate: "2013-10-04",
        description: "Large-scale Adobe breach exposing emails and password hints.",
        dataClasses: ["Email addresses", "Passwords", "Password hints"],
        pwnCount: 152445165,
        isVerified: true,
        domain: "adobe.com",
        severity: "high"
      },
      {
        name: "LinkedIn",
        title: "LinkedIn Breach 2012",
        breachDate: "2012-05-05",
        description: "LinkedIn credentials leaked in bulk.",
        dataClasses: ["Email addresses", "Passwords"],
        pwnCount: 164611595,
        isVerified: true,
        domain: "linkedin.com",
        severity: "high"
      }
    ];
  }

  generateSecurityScore(breaches) {
    if (!breaches || breaches.length === 0) return 95 + Math.floor(Math.random()*5); // 95-99
    let score = 40 + Math.floor(Math.random()*30); // 40-69
    // reduce score for more breaches
    score = Math.max(10, score - (breaches.length - 1) * 8);
    return score;
  }

  calculateRiskLevel(score) {
    if (score >= 80) return "low";
    if (score >= 60) return "medium";
    return "high";
  }

  // perform a mock scan, returning the exact structure frontend expects
  async performScan(email) {
    // simulate delay
    await new Promise(r => setTimeout(r, 900 + Math.random() * 400));

    // random chance to be compromised
    const compromised = Math.random() > 0.45; // ~55% clean, 45% compromised
    const breaches = compromised ? this.mockBreaches : [];

    const securityScore = this.generateSecurityScore(breaches);
    const scanResult = {
      email,
      breachesFound: breaches.length,
      totalExposedRecords: breaches.reduce((s, b) => s + (b.pwnCount || 0), 0),
      breaches,
      securityScore,
      status: breaches.length > 0 ? "compromised" : "clean",
      riskLevel: this.calculateRiskLevel(securityScore),
      recommendations: breaches.length > 0 ? [
        "Change passwords for affected services",
        "Enable 2FA where possible",
        "Use a password manager and unique passwords"
      ] : [
        "Continue good security hygiene",
        "Enable 2FA on critical accounts",
        "Use a strong unique password"
      ],
      source: "MockScanner",
      lastChecked: new Date().toISOString()
    };

    // update in-memory monitored map (so GET /api/emails can reflect it)
    const monitored = {
      id: Date.now().toString(),
      email,
      status: "active",
      breachCount: scanResult.breachesFound,
      securityScore: scanResult.securityScore,
      lastScanned: scanResult.lastChecked,
      createdAt: new Date().toISOString()
    };
    this.monitored.set(email, monitored);

    return scanResult;
  }

  addMonitored(email) {
    if (this.monitored.has(email)) return this.monitored.get(email);
    const initial = {
      id: Date.now().toString(),
      email,
      status: "active",
      breachCount: 0,
      securityScore: 100,
      lastScanned: null,
      createdAt: new Date().toISOString()
    };
    this.monitored.set(email, initial);
    return initial;
  }

  removeMonitored(email) {
    this.monitored.delete(email);
  }

  getMonitoredArray() {
    return Array.from(this.monitored.values());
  }
}

export default new ScannerService();
