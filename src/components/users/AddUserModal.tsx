import React, { useState, useRef } from 'react';
import { Modal, Button, Form, Alert } from 'react-bootstrap';
import { createUser, uploadProfessionalCV, CreateUserData } from '../../services/users.service';

interface AddUserModalProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const AddUserModal: React.FC<AddUserModalProps> = ({ show, onHide, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user' as 'user' | 'professional' | 'admin', // Default role
  });
  
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validated, setValidated] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: value as any // Type assertion needed for role
    }));
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setCvFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const form = e.currentTarget as HTMLFormElement;
    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }
    
    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    // CV is only required for professional role
    if (formData.role === 'professional' && !cvFile) {
      setError('Please upload a CV file for professional accounts');
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      
      // Register the user
      const userData: CreateUserData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role
      };
      
      const createdUser = await createUser(userData);
      
      // If professional, upload CV
      if (formData.role === 'professional' && cvFile) {
        await uploadProfessionalCV(cvFile);
      }
      
      // Reset form and close modal
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'user',
      });
      setCvFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setValidated(false);
      onSuccess();
      onHide();
    } catch (err: any) {
      console.error('Error registering user:', err);
      setError(err.response?.data?.message || 'Failed to register user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Register New User</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-12 mb-3">
              <Form.Group controlId="name">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  Please provide a name.
                </Form.Control.Feedback>
              </Form.Group>
            </div>
          </div>
          
          <div className="row">
            <div className="col-md-12 mb-3">
              <Form.Group controlId="email">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  Please provide a valid email.
                </Form.Control.Feedback>
              </Form.Group>
            </div>
          </div>
          
          <div className="row">
            <div className="col-md-6 mb-3">
              <Form.Group controlId="password">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                />
                <Form.Control.Feedback type="invalid">
                  Password must be at least 8 characters.
                </Form.Control.Feedback>
              </Form.Group>
            </div>
            
            <div className="col-md-6 mb-3">
              <Form.Group controlId="confirmPassword">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  Please confirm password.
                </Form.Control.Feedback>
              </Form.Group>
            </div>
          </div>
          
          <Form.Group className="mb-4" controlId="role">
            <Form.Label>User Role</Form.Label>
            <div className="d-flex gap-4">
              <Form.Check
                type="radio"
                id="role-user"
                name="role"
                label="Regular User"
                value="user"
                checked={formData.role === 'user'}
                onChange={handleChange}
              />
              <Form.Check
                type="radio"
                id="role-professional"
                name="role"
                label="Professional"
                value="professional"
                checked={formData.role === 'professional'}
                onChange={handleChange}
              />
              <Form.Check
                type="radio"
                id="role-admin"
                name="role"
                label="Administrator"
                value="admin"
                checked={formData.role === 'admin'}
                onChange={handleChange}
              />
            </div>
          </Form.Group>
          
          {formData.role === 'professional' && (
            <Form.Group className="mb-3" controlId="cv">
              <Form.Label>CV / Resume</Form.Label>
              <Form.Control
                type="file"
                accept=".pdf,.doc,.docx"
                ref={fileInputRef}
                onChange={handleFileChange}
                required={formData.role === 'professional'}
              />
              <Form.Control.Feedback type="invalid">
                Please upload a CV file.
              </Form.Control.Feedback>
              <Form.Text className="text-muted">
                Upload CV in PDF, DOC or DOCX format (required for professional accounts).
              </Form.Text>
            </Form.Group>
          )}
          
          <div className="d-flex justify-content-end">
            <Button variant="secondary" onClick={onHide} className="me-2">
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Registering...
                </>
              ) : 'Register User'}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AddUserModal; 