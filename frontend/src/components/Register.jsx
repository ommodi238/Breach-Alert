import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Register = () => {
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword)
      return setError("Passwords do not match");

    setLoading(true);

    const response = await register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    });

    if (response.success) navigate("/dashboard");
    else setError(response.error);

    setLoading(false);
  };

  return (
    <div className="dashboard-root d-flex align-items-center">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            
            <div className="text-center mb-4">
              <Link to="/" className="text-decoration-none">
                <div className="d-flex justify-content-center align-items-center">
                  <div className="logo-hex me-3">
                    <Shield size={26} color="#fff" />
                  </div>
                  <span className="brand-title fs-3">BreachAlert</span>
                </div>
              </Link>

              <h1 className="text-white fw-bold mt-3">Create Account</h1>
              <p className="text-light">Start protecting your identity today</p>
            </div>

            <Card className="glass border-cyber">
              <Card.Body className="p-4">

                {error && (
                  <Alert variant="danger" className="bg-danger bg-opacity-10 border-0">
                    {error}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>

                  <Form.Group className="mb-3">
                    <Form.Label className="text-light">Full Name</Form.Label>
                    <div className="input-group">
                      <span className="input-group-text bg-dark border-end-0">
                        <User size={20} className="neon-blue" />
                      </span>
                      <Form.Control
                        type="text"
                        name="name"
                        className="form-input border-start-0"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="text-light">Email</Form.Label>
                    <div className="input-group">
                      <span className="input-group-text bg-dark border-end-0">
                        <Mail size={20} className="neon-blue" />
                      </span>
                      <Form.Control
                        type="email"
                        name="email"
                        className="form-input border-start-0"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="text-light">Password</Form.Label>
                    <div className="input-group">
                      <span className="input-group-text bg-dark border-end-0">
                        <Lock size={20} className="neon-blue" />
                      </span>
                      <Form.Control
                        type="password"
                        name="password"
                        className="form-input border-start-0"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="text-light">Confirm Password</Form.Label>
                    <div className="input-group">
                      <span className="input-group-text bg-dark border-end-0">
                        <Lock size={20} className="neon-blue" />
                      </span>
                      <Form.Control
                        type="password"
                        name="confirmPassword"
                        className="form-input border-start-0"
                        placeholder="Confirm password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </Form.Group>

                  <Button type="submit" className="neon-btn w-100 py-2 fw-bold" disabled={loading}>
                    {loading ? "Creating Account..." : "Create Account"}
                  </Button>

                </Form>

                <div className="text-center mt-3 pt-3 border-top border-secondary">
                  <span className="text-light">Already have an account? </span>
                  <Link to="/login" className="accent">Sign In</Link>
                </div>

              </Card.Body>
            </Card>

          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Register;
