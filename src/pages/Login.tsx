import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { AnalyticsService, ActivityType } from '../services/analytics.service';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    
    try {
      await login(email, password);
      
      // Log login activity
      await AnalyticsService.logActivity(
        ActivityType.LOGIN, 
        'Admin logged in'
      );
      
      navigate('/');
    } catch (err) {
      console.error('Login error:', err);
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="bg-gradient-primary min-vh-100 d-flex align-items-center" 
      style={{ 
        backgroundImage: 'linear-gradient(135deg, #4e73df 0%, #224abe 100%)',
        backgroundSize: 'cover'
      }}>
      <Container>
        <Row className="justify-content-center">
          <Col xl={10} lg={12} md={9}>
            <Card className="o-hidden border-0 shadow-lg my-5">
              <Card.Body className="p-0">
                <Row>
                  <Col lg={6} className="d-none d-lg-block bg-login-image" style={{
                    backgroundImage: 'url("https://source.unsplash.com/K4mSJ7kc0As/600x800")',
                    backgroundPosition: 'center',
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    minHeight: '500px'
                  }}></Col>
                  <Col lg={6}>
                    <div className="p-5">
                      <div className="text-center mb-4">
                        <h1 className="h4 text-gray-900 mb-2">Mental Healthcare</h1>
                        <h2 className="h5 text-gray-900 mb-4">Admin Portal</h2>
                      </div>
                      
                      {error && <Alert variant="danger">{error}</Alert>}
                      
                      <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                          <Form.Label>Email Address</Form.Label>
                          <Form.Control
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="shadow-none"
                          />
                        </Form.Group>
                        
                        <Form.Group className="mb-4">
                          <Form.Label>Password</Form.Label>
                          <Form.Control
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="shadow-none"
                          />
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                          <Form.Check
                            type="checkbox"
                            label="Remember me"
                            className="small"
                          />
                        </Form.Group>
                        
                        <Button 
                          variant="primary" 
                          type="submit" 
                          className="w-100 py-2 mb-3"
                          disabled={loading}
                        >
                          {loading ? (
                            <>
                              <Spinner
                                as="span"
                                animation="border"
                                size="sm"
                                role="status"
                                aria-hidden="true"
                                className="me-2"
                              />
                              Signing in...
                            </>
                          ) : (
                            'Login'
                          )}
                        </Button>
                      </Form>
                      
                      <hr />
                      
                      <div className="text-center">
                        <a className="small text-decoration-none" href="#forgot-password">Forgot Password?</a>
                      </div>
                      <div className="text-center mt-3">
                        <p className="small text-muted mb-0">
                          &copy; 2023 Mental Healthcare Consultancy
                        </p>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login; 