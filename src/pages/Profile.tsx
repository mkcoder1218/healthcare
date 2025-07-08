import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

interface ProfileData {
  name: string;
  email: string;
  role: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState<ProfileData>({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [message, setMessage] = useState<{type: string, text: string} | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setProfileData(prev => ({
        ...prev,
        name: user.name,
        email: user.email,
        role: user.role
      }));
    }
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      // In a real application, you would call an API to update the profile
      // For this demo, we'll simulate a successful update
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Update local storage user data (simulating an API update)
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      const updatedUser = {
        ...currentUser,
        name: profileData.name
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      setMessage({
        type: 'success',
        text: 'Profile updated successfully!'
      });
      setIsEditing(false);
    } catch (error) {
      setMessage({
        type: 'danger',
        text: 'Failed to update profile. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (profileData.newPassword !== profileData.confirmPassword) {
      setMessage({
        type: 'danger',
        text: 'New passwords do not match.'
      });
      setLoading(false);
      return;
    }

    try {
      // In a real application, you would call an API to change the password
      // For this demo, we'll simulate a successful password change
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setMessage({
        type: 'success',
        text: 'Password changed successfully!'
      });
      setIsChangingPassword(false);
      setProfileData(prev => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }));
    } catch (error) {
      setMessage({
        type: 'danger',
        text: 'Failed to change password. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid px-0">
      <Row>
        <Col lg={8} className="mx-auto">
          {message && (
            <Alert variant={message.type} dismissible onClose={() => setMessage(null)}>
              {message.text}
            </Alert>
          )}
          
          <Card className="shadow mb-4">
            <Card.Header className="py-3 d-flex justify-content-between align-items-center">
              <h6 className="m-0 font-weight-bold">Profile Information</h6>
              {!isEditing && (
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => setIsEditing(true)}
                >
                  <i className="bi bi-pencil me-1"></i> Edit
                </Button>
              )}
            </Card.Header>
            <Card.Body>
              {isEditing ? (
                <Form onSubmit={handleProfileUpdate}>
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={profileData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={profileData.email}
                      disabled
                    />
                    <Form.Text className="text-muted">
                      Email address cannot be changed.
                    </Form.Text>
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Role</Form.Label>
                    <Form.Control
                      type="text"
                      name="role"
                      value={profileData.role}
                      disabled
                    />
                  </Form.Group>
                  <div className="d-flex justify-content-end">
                    <Button 
                      variant="secondary" 
                      className="me-2"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      variant="success"
                      disabled={loading}
                    >
                      {loading ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                </Form>
              ) : (
                <div>
                  <Row className="mb-3">
                    <Col md={3} className="fw-bold">Name</Col>
                    <Col md={9}>{profileData.name}</Col>
                  </Row>
                  <Row className="mb-3">
                    <Col md={3} className="fw-bold">Email</Col>
                    <Col md={9}>{profileData.email}</Col>
                  </Row>
                  <Row className="mb-3">
                    <Col md={3} className="fw-bold">Role</Col>
                    <Col md={9}>
                      <span className="badge bg-primary">
                        {profileData.role.charAt(0).toUpperCase() + profileData.role.slice(1)}
                      </span>
                    </Col>
                  </Row>
                </div>
              )}
            </Card.Body>
          </Card>

          <Card className="shadow">
            <Card.Header className="py-3 d-flex justify-content-between align-items-center">
              <h6 className="m-0 font-weight-bold">Security</h6>
              {!isChangingPassword && (
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => setIsChangingPassword(true)}
                >
                  <i className="bi bi-key me-1"></i> Change Password
                </Button>
              )}
            </Card.Header>
            <Card.Body>
              {isChangingPassword ? (
                <Form onSubmit={handlePasswordChange}>
                  <Form.Group className="mb-3">
                    <Form.Label>Current Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="currentPassword"
                      value={profileData.currentPassword}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>New Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="newPassword"
                      value={profileData.newPassword}
                      onChange={handleInputChange}
                      required
                      minLength={8}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Confirm New Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="confirmPassword"
                      value={profileData.confirmPassword}
                      onChange={handleInputChange}
                      required
                      minLength={8}
                    />
                  </Form.Group>
                  <div className="d-flex justify-content-end">
                    <Button 
                      variant="secondary" 
                      className="me-2"
                      onClick={() => setIsChangingPassword(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      variant="success"
                      disabled={loading}
                    >
                      {loading ? 'Updating...' : 'Update Password'}
                    </Button>
                  </div>
                </Form>
              ) : (
                <p className="mb-0">
                  <i className="bi bi-shield-lock me-2"></i>
                  Your password is securely stored. You can change it at any time.
                </p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Profile; 