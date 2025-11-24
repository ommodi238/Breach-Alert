import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Shield, Radar, Cpu, Fingerprint, LayoutGrid } from "lucide-react";

const Landing = () => {
  const benefits = [
    {
      icon: Radar,
      title: "Instant Breach Detection",
      description: "Our scanners sweep the web in real time for leaked credentials tied to your email.",
    },
    {
      icon: Cpu,
      title: "AI Risk Analysis",
      description: "Every scan is powered by machine intelligence to evaluate your security exposure.",
    },
    {
      icon: Fingerprint,
      title: "Identity Integrity Check",
      description: "We assess password reuse, weak links, and identity traceability.",
    },
    {
      icon: LayoutGrid,
      title: "Unified Security Dashboard",
      description: "All your alerts, scans, and exposure levels in one powerful view.",
    }
  ];

  return (
    <div className="dashboard-root">

      {/* NAVBAR */}
      <nav className="navbar-glass">
        <Container className="py-3 d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <div className="logo-hex me-3">
              <Shield size={24} color="#fff" />
            </div>
            <span className="brand-title">SentinelGuard</span>
          </div>

          <div className="d-flex align-items-center gap-4">
            <Link to="/login" className="text-light text-decoration-none fw-semibold">
              Login
            </Link>
            <Link to="/register" className="neon-btn px-3 py-2 rounded fw-bold">
              Create Account
            </Link>
          </div>
        </Container>
      </nav>

      {/* HERO SECTION */}
      <section className="py-5 mt-4 text-center">
        <Container>
          <Row className="justify-content-center">
            <Col lg={10}>

              <h1 className="fw-bold text-white display-4 mb-3">
                Defend Your Digital Identity with  
                <span className="accent"> Next-Gen Breach Intelligence</span>
              </h1>

              <p className="text-light lead mb-4">
                SentinelGuard continuously monitors the web for leaked accounts, compromised emails, and 
                identity exposure — allowing you to stay one step ahead of cyber threats.
              </p>

              <div className="d-flex flex-column flex-md-row justify-content-center gap-3 mt-4">
                <Link to="/register" className="neon-btn px-4 py-3 rounded fw-bold fs-5">
                  Start Monitoring Now →
                </Link>

                <Link to="/login" className="btn btn-outline-light px-4 py-3 fs-5 rounded">
                  Access Security Panel
                </Link>
              </div>

            </Col>
          </Row>
        </Container>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-5">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <h2 className="text-white fw-bold fs-2">
                Why Choose <span className="accent">SentinelGuard?</span>
              </h2>
              <p className="text-light small">
                Because your online identity deserves world-class protection.
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {benefits.map((b, i) => (
              <Col md={6} lg={3} key={i}>
                <Card className="glass border-cyber text-center h-100 p-3">
                  <Card.Body>
                    <div className="neon-blue rounded-circle p-3 d-inline-flex mb-3">
                      <b.icon size={26} />
                    </div>
                    <h5 className="text-white fw-bold mb-2">{b.title}</h5>
                    <p className="text-light small">{b.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA SECTION */}
      <section className="py-5 text-center">
        <Container>
          <Card className="glass border-cyber p-5">
            <h2 className="text-white fw-bold mb-3">Take Control of Your Online Safety</h2>
            <p className="text-light mb-4">
              Your identity is exposed in more places than you think.  
              Start monitoring today — stay aware, stay protected.
            </p>

            <Link to="/register" className="neon-btn px-5 py-3 rounded fw-bold fs-5">
              Get Started Free
            </Link>
          </Card>
        </Container>
      </section>

    </div>
  );
};

export default Landing;
