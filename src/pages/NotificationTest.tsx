import React, { useState } from 'react';
import { Card, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import axios from 'axios';

const NotificationTest: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'info',
    link: '',
    isSystemAnnouncement: false
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setSuccess(null);
      setError(null);
      
      const { title, message, type, link, isSystemAnnouncement } = formData;
      const endpoint = isSystemAnnouncement 
        ? '/api/notifications/test/system-announcement'
        : '/api/notifications/test';
      
      const { data } = await axios.post(endpoint, 
        { title, message, type, link: link || undefined },
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      setSuccess(isSystemAnnouncement 
        ? 'System announcement sent to all users!' 
        : 'Test notification created successfully!');
      
      // Reset form if it's a single notification
      if (!isSystemAnnouncement) {
        setFormData({
          title: '',
          message: '',
          type: 'info',
          link: '',
          isSystemAnnouncement: false
        });
      }
    } catch (err) {
      console.error('Error creating test notification:', err);
      setError(err instanceof Error ? err.message : 'Failed to create notification');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="container-fluid px-0">
      <Card className="shadow-sm">
        <Card.Header>
          <h5 className="mb-0">Notification Testing</h5>
        </Card.Header>
        <Card.Body>
          {success && (
            <Alert variant="success" dismissible onClose={() => setSuccess(null)}>
              {success}
            </Alert>
          )}
          
          {error && (
            <Alert variant="danger" dismissible onClose={() => setError(null)}>
              {error}
            </Alert>
          )}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                id="isSystemAnnouncement"
                name="isSystemAnnouncement"
                label="Send as system announcement to all users"
                checked={formData.isSystemAnnouncement}
                onChange={handleChange}
              />
              <Form.Text className="text-muted">
                System announcements will be sent to all users in the system
              </Form.Text>
            </Form.Group>
            
            <Row>
              <Col md={8}>
                <Form.Group className="mb-3">
                  <Form.Label>Notification Title</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    placeholder="Enter notification title"
                  />
                </Form.Group>
              </Col>
              
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Type</Form.Label>
                  <Form.Select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                  >
                    <option value="info">Info</option>
                    <option value="success">Success</option>
                    <option value="warning">Warning</option>
                    <option value="error">Error</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            
            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control
                as="textarea"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Enter notification message"
                rows={3}
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Link (Optional)</Form.Label>
              <Form.Control
                type="text"
                name="link"
                value={formData.link}
                onChange={handleChange}
                placeholder="e.g., /consultations/123"
              />
              <Form.Text className="text-muted">
                A relative URL to navigate to when the notification is clicked
              </Form.Text>
            </Form.Group>
            
            <div className="d-flex justify-content-end">
              <Button 
                variant="primary" 
                type="submit" 
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Test Notification'}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default NotificationTest; 