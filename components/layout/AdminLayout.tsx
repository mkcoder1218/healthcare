import React, { useState, ReactNode, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthService } from '../../services/auth.service';

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userName, setUserName] = useState('Admin');
  const location = useLocation();
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if user is authenticated, if not redirect to login
    if (!AuthService.isAuthenticated()) {
      navigate('/login');
      return;
    }
    
    // Get current user
    const user = AuthService.getCurrentUser();
    if (user && user.name) {
      setUserName(user.name);
    }
  }, [navigate]);
  
  const handleLogout = () => {
    AuthService.logout();
    navigate('/login');
  };
  
  const navigation = [
    { name: 'Dashboard', href: '/', icon: '📊' },
    { name: 'Professionals', href: '/professionals', icon: '👨‍⚕️' },
    { name: 'Users', href: '/users', icon: '👥' },
    { name: 'Consultations', href: '/consultations', icon: '📝' },
  ];
  
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className={`bg-indigo-700 text-white w-64 fixed h-full transition-all duration-200 ${sidebarOpen ? 'left-0' : '-left-64'} lg:left-0`}>
        <div className="p-4">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
        </div>
        <nav className="mt-8">
          <ul>
            {navigation.map((item) => (
              <li key={item.name} className="mb-2">
                <Link
                  to={item.href}
                  className={`flex items-center px-4 py-2 hover:bg-indigo-800 ${location.pathname === item.href ? 'bg-indigo-800' : ''}`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <button 
            className="lg:hidden text-gray-600" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? '✖' : '☰'}
          </button>
          <div className="flex items-center ml-auto">
            <span className="mr-4">{userName}</span>
            <button 
              className="bg-red-500 text-white px-3 py-1 rounded-md"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </header>
        
        {/* Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
      
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-10"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminLayout; 