import React, { useState, ReactNode, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Container, Navbar, Nav, Button, Dropdown } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import NotificationCenter from '../notifications/NotificationCenter';
import AddProfessionalModal from '../professionals/AddProfessionalModal';
import AddConsultationModal from '../consultations/AddConsultationModal';
import AddUserModal from '../users/AddUserModal';

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true); // Default to open
  const [userName, setUserName] = useState('Admin');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);
  const [showAddProfessionalModal, setShowAddProfessionalModal] = useState(false);
  const [showAddConsultationModal, setShowAddConsultationModal] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user, isAuthenticated } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  
  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 992;
      setIsMobile(mobile);
      if (!mobile) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial check
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  // Verify authentication status when component mounts
  useEffect(() => {
    if (!isAuthenticated) {
      console.log('User not authenticated, redirecting to login');
      navigate('/login');
      return;
    }
    
    console.log('User authenticated in layout:', user);
    
    if (user && user.name) {
      setUserName(user.name);
    }
  }, [isAuthenticated, navigate, user]);
  
  const handleLogout = () => {
    console.log('Logging out user');
    logout();
    navigate('/login');
  };
  
  const handleAddProfessionalSuccess = () => {
    // Optionally refresh data or show success message
    if (location.pathname === '/professionals') {
      // If on professionals page, could trigger a refresh
      navigate(0); // Simple refresh approach
    }
  };
  
  const handleAddConsultationSuccess = () => {
    // Optionally refresh data or show success message
    if (location.pathname === '/consultations') {
      navigate(0); // Simple refresh approach
    }
  };
  
  const handleAddUserSuccess = () => {
    // Optionally refresh data or show success message
    if (location.pathname === '/users') {
      navigate(0); // Simple refresh approach
    }
  };
  
  // If not authenticated, don't render anything
  if (!isAuthenticated) {
    return null;
  }
  
  const navigation = [
    { name: 'Dashboard', href: '/', icon: 'bi-speedometer2' },
    { name: 'Professionals', href: '/professionals', icon: 'bi-person-badge' },
    { name: 'Users', href: '/users', icon: 'bi-people' },
    { name: 'Consultations', href: '/consultations', icon: 'bi-calendar-check' },
    { name: 'Activity Logs', href: '/activity-logs', icon: 'bi-activity' },
    { name: 'Notifications', href: '/notifications', icon: 'bi-bell' },
    { name: 'Notification Test', href: '/notification-test', icon: 'bi-send' },
  ];

  // Function to check if a nav item is active
  const isNavItemActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };
  
  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <div 
        className={`sidebar bg-dark text-white ${sidebarOpen ? 'show' : ''}`}
      >
        <div className="sidebar-header p-4 border-bottom border-secondary">
          <div className="d-flex align-items-center">
            <i className="bi bi-hospital text-primary me-2 fs-4"></i>
            <h4 className="mb-0">Healthcare Admin</h4>
          </div>
        </div>
        
        <div className="p-2 mt-2">
          <Nav className="flex-column">
            {navigation.map((item) => (
              <Nav.Item key={item.name} className="mb-2">
                <Link 
                  to={item.href} 
                  className={`nav-link py-3 px-3 d-flex align-items-center ${
                    isNavItemActive(item.href) 
                      ? 'active bg-primary bg-opacity-25 text-white rounded fw-bold' 
                      : 'text-light'
                  }`}
                  onClick={() => isMobile && setSidebarOpen(false)}
                >
                  <div className="d-flex align-items-center justify-content-center me-3 fs-5">
                    <i className={`bi ${item.icon}`}></i>
                  </div>
                  <span>{item.name}</span>
                  {isNavItemActive(item.href) && (
                    <span className="ms-auto">
                      <i className="bi bi-chevron-right"></i>
                    </span>
                  )}
                </Link>
              </Nav.Item>
            ))}
          </Nav>
          
          <div className="mt-4 p-3 bg-primary bg-opacity-10 rounded">
            <div className="d-flex align-items-center mb-2">
              <i className="bi bi-info-circle text-info me-2"></i>
              <span className="text-white-50 small">Navigation Help</span>
            </div>
            <p className="text-white-50 small mb-0">
              Click on any menu item to navigate to different sections of the admin panel.
            </p>
          </div>
        </div>
        
        <div className="mt-auto p-3 border-top border-secondary">
          <div className="d-flex align-items-center text-white-50">
            <i className="bi bi-info-circle me-2"></i>
            <small>Version 1.0.0</small>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <Navbar bg="white" expand="lg" className="shadow-sm py-2 px-3 sticky-top">
          <Container fluid className="px-0">
            <Button 
              variant="light" 
              className="border-0"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <i className={`bi ${sidebarOpen ? 'bi-x-lg' : 'bi-list'} fs-5`}></i>
            </Button>
            
            <div className="ms-auto d-flex align-items-center">
              {/* Dark Mode Toggle */}
              <div className="me-3">
                <Button 
                  variant="light" 
                  className="border-0 rounded-circle theme-toggle p-1" 
                  style={{ width: '40px', height: '40px' }}
                  onClick={toggleDarkMode}
                  title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                >
                  <i className={`bi ${darkMode ? 'bi-sun' : 'bi-moon'} fs-5`}></i>
                </Button>
              </div>
              
              <div className="position-relative me-3">
                <NotificationCenter />
              </div>
              
              <Dropdown align="end">
                <Dropdown.Toggle variant="light" id="dropdown-user" className="d-flex align-items-center border-0 bg-transparent">
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: '36px', height: '36px' }}>
                    {userName.charAt(0).toUpperCase()}
                  </div>
                  <div className="d-none d-md-block">
                    <div className="fw-bold">{userName}</div>
                    <div className="small text-muted">Administrator</div>
                  </div>
                </Dropdown.Toggle>

                <Dropdown.Menu className="shadow-sm border-0">
                  <Dropdown.Item as={Link} to="/profile">
                    <i className="bi bi-person me-2"></i> Profile
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/settings">
                    <i className="bi bi-gear me-2"></i> Settings
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2"></i> Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </Container>
        </Navbar>
        
        {/* Page Title */}
        <div className="page-header bg-white py-4 px-4 mb-4 shadow-sm">
          <div className="container-fluid px-0">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center">
              <div>
                {location.pathname === '/' && (
                  <>
                    <h1 className="h3 mb-1 text-gray-800 fw-bold">Dashboard</h1>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb mb-0 small">
                        <li className="breadcrumb-item active">Dashboard</li>
                      </ol>
                    </nav>
                  </>
                )}
                {location.pathname.startsWith('/professionals') && (
                  <>
                    <h1 className="h3 mb-1 text-gray-800 fw-bold">Professionals Management</h1>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb mb-0 small">
                        <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Dashboard</Link></li>
                        <li className="breadcrumb-item active">Professionals</li>
                      </ol>
                    </nav>
                  </>
                )}
                {location.pathname.startsWith('/users') && (
                  <>
                    <h1 className="h3 mb-1 text-gray-800 fw-bold">Users Management</h1>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb mb-0 small">
                        <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Dashboard</Link></li>
                        <li className="breadcrumb-item active">Users</li>
                      </ol>
                    </nav>
                  </>
                )}
                {location.pathname.startsWith('/consultations') && (
                  <>
                    <h1 className="h3 mb-1 text-gray-800 fw-bold">Consultations Management</h1>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb mb-0 small">
                        <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Dashboard</Link></li>
                        <li className="breadcrumb-item active">Consultations</li>
                      </ol>
                    </nav>
                  </>
                )}
                {location.pathname.startsWith('/activity-logs') && (
                  <>
                    <h1 className="h3 mb-1 text-gray-800 fw-bold">Activity Logs</h1>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb mb-0 small">
                        <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Dashboard</Link></li>
                        <li className="breadcrumb-item active">Activity Logs</li>
                      </ol>
                    </nav>
                  </>
                )}
                {location.pathname.startsWith('/notifications') && !location.pathname.startsWith('/notification-test') && (
                  <>
                    <h1 className="h3 mb-1 text-gray-800 fw-bold">Notifications</h1>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb mb-0 small">
                        <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Dashboard</Link></li>
                        <li className="breadcrumb-item active">Notifications</li>
                      </ol>
                    </nav>
                  </>
                )}
                {location.pathname.startsWith('/notification-test') && (
                  <>
                    <h1 className="h3 mb-1 text-gray-800 fw-bold">Notification Test</h1>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb mb-0 small">
                        <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Dashboard</Link></li>
                        <li className="breadcrumb-item active">Notification Test</li>
                      </ol>
                    </nav>
                  </>
                )}
                {location.pathname.startsWith('/profile') && (
                  <>
                    <h1 className="h3 mb-1 text-gray-800 fw-bold">Admin Profile</h1>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb mb-0 small">
                        <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Dashboard</Link></li>
                        <li className="breadcrumb-item active">Profile</li>
                      </ol>
                    </nav>
                  </>
                )}
                {location.pathname.startsWith('/settings') && (
                  <>
                    <h1 className="h3 mb-1 text-gray-800 fw-bold">Settings</h1>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb mb-0 small">
                        <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Dashboard</Link></li>
                        <li className="breadcrumb-item active">Settings</li>
                      </ol>
                    </nav>
                  </>
                )}
              </div>
              
              <div className="mt-3 mt-md-0">
                {location.pathname === '/' && (
                  <Button variant="primary" size="sm">
                    <i className="bi bi-arrow-repeat me-1"></i> Refresh Data
                  </Button>
                )}
                {location.pathname.startsWith('/professionals') && (
                  <Button variant="primary" size="sm" onClick={() => setShowAddProfessionalModal(true)}>
                    <i className="bi bi-person-plus me-1"></i> Add Professional
                  </Button>
                )}
                {location.pathname.startsWith('/users') && (
                  <Button variant="primary" size="sm" onClick={() => setShowAddUserModal(true)}>
                    <i className="bi bi-person-plus-fill me-1"></i> Add User
                  </Button>
                )}
                {location.pathname.startsWith('/consultations') && (
                  <Button variant="primary" size="sm" onClick={() => setShowAddConsultationModal(true)}>
                    <i className="bi bi-plus-circle me-1"></i> New Consultation
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="container-fluid px-4 pb-5">
          {children}
        </div>
        
        {/* Footer */}
        <footer className="bg-white py-4 px-4 mt-auto border-top">
          <div className="container-fluid px-0">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
              <div className="text-muted small">
                &copy; {new Date().getFullYear()} Healthcare Admin. All rights reserved.
              </div>
              <div className="text-muted small mt-2 mt-md-0">
                Version 1.0.0
              </div>
            </div>
          </div>
        </footer>
      </div>
      
      {/* Mobile Overlay */}
      {sidebarOpen && isMobile && (
        <div 
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 1025 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Add Professional Modal */}
      <AddProfessionalModal 
        show={showAddProfessionalModal}
        onHide={() => setShowAddProfessionalModal(false)}
        onSuccess={handleAddProfessionalSuccess}
      />
      
      {/* Add Consultation Modal */}
      <AddConsultationModal
        show={showAddConsultationModal}
        onHide={() => setShowAddConsultationModal(false)}
        onSuccess={handleAddConsultationSuccess}
      />
      
      {/* Add User Modal */}
      <AddUserModal
        show={showAddUserModal}
        onHide={() => setShowAddUserModal(false)}
        onSuccess={handleAddUserSuccess}
      />
    </div>
  );
};

export default AdminLayout; 