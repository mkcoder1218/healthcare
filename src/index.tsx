import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { NotificationProvider } from './contexts/NotificationContext';
import AdminLayout from './components/layout/AdminLayout';

// Import Bootstrap and CSS
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './index.css';

// Import pages
import Dashboard from './pages/Dashboard';
import AdminUsers from './pages/admin/AdminUsers';
import ProfessionalsList from './pages/professionals/ProfessionalsList';
import ProfessionalDetail from './pages/professionals/ProfessionalDetail';
import UsersList from './pages/users/UsersList';
import ActivityLogs from './pages/ActivityLogs';
import ConsultationsList from './pages/consultations/ConsultationsList';
import ConsultationDetail from './pages/consultations/ConsultationDetail';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';
import NotificationTest from './pages/NotificationTest';

// Protected route component
interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

const AdminPanel: React.FC = () => {
  return (
    <AuthProvider>
      <ThemeProvider>
        <NotificationProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <Dashboard />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin-users" 
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <AdminUsers />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/professionals" 
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <ProfessionalsList />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/professionals/:id" 
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <ProfessionalDetail />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/users" 
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <UsersList />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/activity-logs" 
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <ActivityLogs />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/consultations" 
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <ConsultationsList />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/consultations/:id" 
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <ConsultationDetail />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
              <Route 
                path="/notifications" 
                element={
                  <ProtectedRoute>
                    <AdminLayout>
                      <Notifications />
                    </AdminLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/notification-test" 
                element={
                  <ProtectedRoute>
                    <AdminLayout>
                      <NotificationTest />
                    </AdminLayout>
                  </ProtectedRoute>
                } 
              />
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <Profile />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/settings" 
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <Settings />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
          </Routes>
        </Router>
        </NotificationProvider>
      </ThemeProvider>
    </AuthProvider>
  );
};

// Mount the app to the DOM
const root = createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <AdminPanel />
  </React.StrictMode>
); 