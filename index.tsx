import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AdminLayout from './components/layout/AdminLayout';
import './index.css';

// Import pages
import Dashboard from './pages/Dashboard';
import AdminUsers from './pages/admin/AdminUsers';
import ProfessionalsList from './pages/professionals/ProfessionalsList';
import UsersList from './pages/users/UsersList';
import ConsultationsList from './pages/consultations/ConsultationsList';
import ConsultationDetail from './pages/consultations/ConsultationDetail';
import Login from './pages/Login';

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

const AdminPanel: React.FC = () => {
  return (
    <AuthProvider>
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
        </Routes>
    </Router>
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