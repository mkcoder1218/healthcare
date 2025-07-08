import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col, Alert, Modal } from 'react-bootstrap';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
}

interface DisplaySettings {
  compactView: boolean;
  showHelpTips: boolean;
  animationsEnabled: boolean;
}

const Settings: React.FC = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState<{type: string, text: string} | null>(null);
  const [loading, setLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [exportLoading, setExportLoading] = useState(false);
  
  // Initialize settings from localStorage or use defaults
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>(() => {
    const savedSettings = localStorage.getItem('notificationSettings');
    return savedSettings ? JSON.parse(savedSettings) : {
      emailNotifications: true,
      pushNotifications: true,
      smsNotifications: false
    };
  });
  
  const [displaySettings, setDisplaySettings] = useState<DisplaySettings>(() => {
    const savedSettings = localStorage.getItem('displaySettings');
    return savedSettings ? JSON.parse(savedSettings) : {
      compactView: false,
      showHelpTips: true,
      animationsEnabled: true
    };
  });

  // Apply display settings when they change
  useEffect(() => {
    // Apply compact view
    if (displaySettings.compactView) {
      document.body.classList.add('compact-view');
    } else {
      document.body.classList.remove('compact-view');
    }

    // Apply help tips
    if (displaySettings.showHelpTips) {
      document.body.classList.add('show-help-tips');
    } else {
      document.body.classList.remove('show-help-tips');
    }

    // Apply animations
    if (displaySettings.animationsEnabled) {
      document.body.classList.remove('disable-animations');
    } else {
      document.body.classList.add('disable-animations');
    }
  }, [displaySettings]);

  const handleNotificationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setNotificationSettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handleDisplayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setDisplaySettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      // In a real application, you would call an API to save settings
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Save settings to localStorage
      localStorage.setItem('notificationSettings', JSON.stringify(notificationSettings));
      localStorage.setItem('displaySettings', JSON.stringify(displaySettings));
      
      setMessage({
        type: 'success',
        text: 'Settings saved successfully!'
      });
    } catch (error) {
      setMessage({
        type: 'danger',
        text: 'Failed to save settings. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleExportData = async () => {
    setExportLoading(true);
    try {
      // In a real application, you would call an API to get user data
      // Here we'll simulate the export by creating a JSON file with mock data
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const userData = {
        user: {
          id: user?.id || 1,
          name: user?.name || 'Admin User',
          email: user?.email || 'admin@example.com',
          role: user?.role || 'admin',
        },
        settings: {
          notifications: notificationSettings,
          display: displaySettings,
          theme: darkMode ? 'dark' : 'light'
        },
        activity: [
          { action: 'Login', timestamp: new Date().toISOString() },
          { action: 'Updated Settings', timestamp: new Date(Date.now() - 86400000).toISOString() },
          { action: 'Approved Professional', timestamp: new Date(Date.now() - 172800000).toISOString() }
        ]
      };
      
      // Create a downloadable file
      const dataStr = JSON.stringify(userData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      // Create a link and trigger download
      const a = document.createElement('a');
      a.href = url;
      a.download = `user_data_export_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      
      // Clean up
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setMessage({
        type: 'success',
        text: 'Data exported successfully!'
      });
    } catch (error) {
      setMessage({
        type: 'danger',
        text: 'Failed to export data. Please try again.'
      });
    } finally {
      setExportLoading(false);
    }
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmText !== 'DELETE') {
      setMessage({
        type: 'danger',
        text: 'Please type DELETE to confirm account deletion.'
      });
      return;
    }

    setLoading(true);
    // In a real application, you would call an API to delete the account
    setTimeout(() => {
      // Clear all local storage
      localStorage.clear();
      // Log out the user
      logout();
      // Redirect to login
      navigate('/login');
    }, 1500);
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
            <Card.Header className="py-3">
              <h6 className="m-0 font-weight-bold">Appearance Settings</h6>
            </Card.Header>
            <Card.Body>
              <Form>
                <Form.Group className="mb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <Form.Label className="mb-0 fw-bold">Dark Mode</Form.Label>
                      <div className="text-muted small">Enable dark mode for a more comfortable viewing experience in low light.</div>
                    </div>
                    <Form.Check
                      type="switch"
                      id="dark-mode-switch"
                      checked={darkMode}
                      onChange={toggleDarkMode}
                      label=""
                    />
                  </div>
                </Form.Group>
                
                <Form.Group className="mb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <Form.Label className="mb-0 fw-bold">Compact View</Form.Label>
                      <div className="text-muted small">Reduce spacing to fit more content on screen.</div>
                    </div>
                    <Form.Check
                      type="switch"
                      id="compact-view-switch"
                      name="compactView"
                      checked={displaySettings.compactView}
                      onChange={handleDisplayChange}
                      label=""
                    />
                  </div>
                </Form.Group>
                
                <Form.Group className="mb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <Form.Label className="mb-0 fw-bold">Show Help Tips</Form.Label>
                      <div className="text-muted small">Display helpful tooltips throughout the interface.</div>
                    </div>
                    <Form.Check
                      type="switch"
                      id="help-tips-switch"
                      name="showHelpTips"
                      checked={displaySettings.showHelpTips}
                      onChange={handleDisplayChange}
                      label=""
                    />
                  </div>
                  {displaySettings.showHelpTips && (
                    <div className="mt-2 p-2 bg-info bg-opacity-10 border border-info border-opacity-25 rounded">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-info-circle text-info me-2 mt-1"></i>
                        <div className="small">
                          <strong>Help Tip:</strong> This is an example of a help tip that appears when "Show Help Tips" is enabled.
                        </div>
                      </div>
                    </div>
                  )}
                </Form.Group>
                
                <Form.Group className="mb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <Form.Label className="mb-0 fw-bold">Enable Animations</Form.Label>
                      <div className="text-muted small">Use animations for a more dynamic experience.</div>
                    </div>
                    <Form.Check
                      type="switch"
                      id="animations-switch"
                      name="animationsEnabled"
                      checked={displaySettings.animationsEnabled}
                      onChange={handleDisplayChange}
                      label=""
                    />
                  </div>
                </Form.Group>
              </Form>
            </Card.Body>
          </Card>
          
          <Card className="shadow mb-4">
            <Card.Header className="py-3">
              <h6 className="m-0 font-weight-bold">Notification Preferences</h6>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={saveSettings}>
                <Form.Group className="mb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <Form.Label className="mb-0 fw-bold">Email Notifications</Form.Label>
                      <div className="text-muted small">Receive important updates via email.</div>
                    </div>
                    <Form.Check
                      type="switch"
                      id="email-switch"
                      name="emailNotifications"
                      checked={notificationSettings.emailNotifications}
                      onChange={handleNotificationChange}
                      label=""
                    />
                  </div>
                </Form.Group>
                
                <Form.Group className="mb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <Form.Label className="mb-0 fw-bold">Push Notifications</Form.Label>
                      <div className="text-muted small">Receive notifications in your browser.</div>
                    </div>
                    <Form.Check
                      type="switch"
                      id="push-switch"
                      name="pushNotifications"
                      checked={notificationSettings.pushNotifications}
                      onChange={handleNotificationChange}
                      label=""
                    />
                  </div>
                </Form.Group>
                
                <Form.Group className="mb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <Form.Label className="mb-0 fw-bold">SMS Notifications</Form.Label>
                      <div className="text-muted small">Receive urgent alerts via text message.</div>
                    </div>
                    <Form.Check
                      type="switch"
                      id="sms-switch"
                      name="smsNotifications"
                      checked={notificationSettings.smsNotifications}
                      onChange={handleNotificationChange}
                      label=""
                    />
                  </div>
                </Form.Group>
                
                <div className="d-flex justify-content-end mt-4">
                  <Button 
                    type="submit" 
                    variant="primary"
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save Settings'}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
          
          <Card className="shadow">
            <Card.Header className="py-3">
              <h6 className="m-0 font-weight-bold">Data & Privacy</h6>
            </Card.Header>
            <Card.Body>
              <div className="mb-4">
                <h6 className="fw-bold">Export Your Data</h6>
                <p className="text-muted small mb-3">
                  Download a copy of your data from the system.
                </p>
                <Button 
                  variant="outline-primary" 
                  size="sm"
                  onClick={handleExportData}
                  disabled={exportLoading}
                >
                  {exportLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Exporting...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-download me-1"></i> Export Data
                    </>
                  )}
                </Button>
              </div>
              
              <div>
                <h6 className="fw-bold">Delete Account</h6>
                <p className="text-muted small mb-3">
                  Permanently delete your account and all associated data.
                </p>
                <Button 
                  variant="outline-danger" 
                  size="sm"
                  onClick={() => setShowDeleteModal(true)}
                >
                  <i className="bi bi-trash me-1"></i> Delete Account
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Delete Account Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Account Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>This action cannot be undone. All your data will be permanently deleted.</p>
          <p>Please type <strong>DELETE</strong> to confirm:</p>
          <Form.Control
            type="text"
            value={deleteConfirmText}
            onChange={(e) => setDeleteConfirmText(e.target.value)}
            className="mb-3"
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="danger" 
            onClick={handleDeleteAccount}
            disabled={loading}
          >
            {loading ? 'Deleting...' : 'Delete Account'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Settings; 