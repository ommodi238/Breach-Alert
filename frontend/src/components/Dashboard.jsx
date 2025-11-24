import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Table,
  Badge,
  Navbar,
  Nav,
  Modal,
  Spinner,
} from "react-bootstrap";
import {
  Shield,
  User,
  LogOut,
  Plus,
  Eye,
  Trash2,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  "https://breachalert-backend.onrender.com/api";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [emails, setEmails] = useState([]);
  const [newEmail, setNewEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [scanningEmail, setScanningEmail] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [showScanModal, setShowScanModal] = useState(false);

  // Protect route
  useEffect(() => {
    if (!loading && !user) navigate("/login");
  }, [loading, user]);

  // Load emails
  useEffect(() => {
    if (user) loadEmails();
  }, [user]);

  const loadEmails = async () => {
    try {
      const res = await fetch(`${API_BASE}/emails`);
      if (res.ok) {
        const data = await res.json();
        setEmails(data || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addEmail = async (e) => {
    e.preventDefault();
    if (!newEmail) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/emails`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newEmail }),
      });

      if (res.ok) {
        const created = await res.json();
        setEmails([...emails, created]);
        setNewEmail("");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const scanEmail = async (email) => {
    setScanningEmail(email);
    try {
      const res = await fetch(`${API_BASE}/scans/scan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        const json = await res.json();
        setScanResult(json.data);
        setShowScanModal(true);
        loadEmails();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setScanningEmail(null);
    }
  };

  const removeEmail = async (email) => {
    if (!window.confirm(`Stop monitoring ${email}?`)) return;

    try {
      const res = await fetch(
        `${API_BASE}/emails/${encodeURIComponent(email)}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        setEmails(emails.filter((e) => e.email !== email));
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <div className="dashboard-center">
        <Spinner animation="border" />
        <p className="text-muted mt-3">Loading...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-root">
      {/* NAVBAR */}
      <Navbar className="navbar-glass" expand="lg" variant="dark">
        <Container>
          <Navbar.Brand className="d-flex align-items-center gap-2">
            <div className="logo-hex">
              <Shield size={22} color="white" />
            </div>
            <span className="brand-title">BreachAlert</span>
          </Navbar.Brand>

          <Nav className="ms-auto align-items-center">
            <span className="text-light me-3 d-flex align-items-center gap-1">
              <User size={18} /> {user.name || user.email}
            </span>

            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              <LogOut size={14} /> Logout
            </Button>
          </Nav>
        </Container>
      </Navbar>

      {/* PAGE CONTENT */}
      <Container className="py-4">
        {/* ADD EMAIL */}
        <Card className="glass mb-4">
          <Card.Body>
            <Form onSubmit={addEmail} className="d-flex gap-2">
              <Form.Control
                type="email"
                placeholder="Enter email to monitor"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="form-input"
                required
              />
              <Button className="neon-btn" type="submit" disabled={loading}>
                <Plus size={16} /> Add
              </Button>
            </Form>
          </Card.Body>
        </Card>

        {/* EMAIL TABLE */}
        <Card className="glass mb-4">
          <Card.Body>
            <h5 className="mb-3">Monitored Emails</h5>

            {emails.length === 0 ? (
              <div className="empty-state">No emails added yet.</div>
            ) : (
              <Table responsive hover className="table-cyber">
                <thead>
                  <tr>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Breaches</th>
                    <th>Score</th>
                    <th>Last Scan</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {emails.map((item) => (
                    <tr key={item.email}>
                      <td className="text-white">{item.email}</td>

                      <td>
                        <Badge bg="success">Active</Badge>
                      </td>

                      <td>
                        <Badge
                          bg={item.breachCount > 0 ? "danger" : "success"}
                        >
                          {item.breachCount || 0}
                        </Badge>
                      </td>

                      <td>
                        <Badge
                          bg={
                            item.securityScore >= 80
                              ? "success"
                              : item.securityScore >= 60
                              ? "warning"
                              : "danger"
                          }
                        >
                          {item.securityScore}
                        </Badge>
                      </td>

                      <td className="text-muted">
                        {item.lastScanned
                          ? new Date(item.lastScanned).toLocaleString()
                          : "Never"}
                      </td>

                      <td>
                        <div className="d-flex gap-2">
                          <button
                            className="table-action-btn"
                            onClick={() => scanEmail(item.email)}
                            disabled={scanningEmail === item.email}
                          >
                            <Eye size={14} />{" "}
                            {scanningEmail === item.email
                              ? "Scanning..."
                              : "Scan"}
                          </button>

                          <button
                            className="table-delete-btn"
                            onClick={() => removeEmail(item.email)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Card.Body>
        </Card>
      </Container>

      {/* SCAN RESULT MODAL */}
      <Modal
        show={showScanModal}
        onHide={() => setShowScanModal(false)}
        centered
        size="lg"
        className="modal-cyber"
      >
        <Modal.Header closeButton className="modal-header-cyber">
          <Modal.Title>{scanResult?.email} – Results</Modal.Title>
        </Modal.Header>

        <Modal.Body className="modal-body-cyber">
          {!scanResult ? (
            <Spinner animation="border" />
          ) : (
            <>
              <h4
                className={`mb-3 ${
                  scanResult.breachesFound > 0
                    ? "text-danger"
                    : "text-success"
                }`}
              >
                {scanResult.breachesFound > 0
                  ? "Breaches Found"
                  : "No Breaches Detected"}
              </h4>

              {scanResult.breachesFound > 0 &&
                scanResult.breaches.map((b, idx) => (
                  <Card key={idx} className="breach-card-modal mb-2">
                    <Card.Body>
                      <strong>{b.title}</strong>
                      <p className="text-muted small">{b.description}</p>
                    </Card.Body>
                  </Card>
                ))}

              <div className="mt-3">
                <strong>Security Score:</strong>{" "}
                {scanResult.securityScore}/100
              </div>
            </>
          )}
        </Modal.Body>

        <Modal.Footer className="modal-footer-cyber">
          <Button variant="secondary" onClick={() => setShowScanModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Dashboard;
