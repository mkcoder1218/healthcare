import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { NotificationProvider } from './contexts/NotificationContext';
import AdminLayout from './components/layout/AdminLayout';

// Import pages
import Dashboard from './pages/Dashboard';
import AdminUsers from './pages/admin/AdminUsers';
import ProfessionalsList from './pages/professionals/ProfessionalsList';
import UsersList from './pages/users/UsersList';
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
    return <div className="p-4">Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ThemeProvider>
        <NotificationProvider>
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
          </Routes>
        </NotificationProvider>
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App; 