import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Mail, Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const response = await login(formData.email, formData.password);

    if (response && response.success) {
      navigate('/dashboard');
    } else {
      setError(response.error || "Login failed");
    }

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
              <h1 className="text-white fw-bold mt-3">Welcome Back</h1>
              <p className="text-light">Sign in to continue</p>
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

                  <Form.Group className="mb-4">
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

                  <Button type="submit" className="neon-btn w-100 py-2 fw-bold" disabled={loading}>
                   {loading ? "Signing In..." : "Sign In"}
                  </Button>


                </Form>

                <div className="text-center mt-3 pt-3 border-top border-secondary">
                  <span className="text-light">Don't have an account? </span>
                  <Link to="/register" className="accent">Sign Up</Link>
                </div>

              </Card.Body>
            </Card>

          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
