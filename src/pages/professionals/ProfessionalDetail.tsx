import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

interface Professional {
  id: number;
  name: string;
  email: string;
  specialty: string;
  status: string;
  patients: number;
  cvPath?: string;
  cvUrl?: string;
}

const ProfessionalDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [professional, setProfessional] = useState<Professional | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfessional = async () => {
      try {
        const response = await axios.get(`/api/admin/professionals/${id}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        setProfessional(response.data.professional);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching professional:', err);
        setError('Failed to load professional details');
        setLoading(false);
      }
    };

    fetchProfessional();
  }, [id]);

  const viewCV = () => {
    if (professional?.cvUrl) {
      window.open(professional.cvUrl, '_blank');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center h-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <strong>Error!</strong> {error}
      </div>
    );
  }

  if (!professional) {
    return (
      <div className="alert alert-warning" role="alert">
        <strong>Not Found!</strong> Professional not found
      </div>
    );
  }

  return (
    <div className="card shadow">
      <div className="card-header d-flex justify-content-between align-items-center">
        <div>
          <h3 className="card-title mb-0">
            Professional Details
          </h3>
          <p className="text-muted small mb-0">
            ID: {professional.id}
          </p>
        </div>
        <Link to="/professionals" className="btn btn-primary">
          Back to List
        </Link>
      </div>
      <div className="card-body">
        <div className="row mb-3">
          <div className="col-md-3 fw-bold">Name</div>
          <div className="col-md-9">{professional.name || 'N/A'}</div>
        </div>
        <div className="row mb-3">
          <div className="col-md-3 fw-bold">Email</div>
          <div className="col-md-9">{professional.email || 'N/A'}</div>
        </div>
        <div className="row mb-3">
          <div className="col-md-3 fw-bold">Specialty</div>
          <div className="col-md-9">{professional.specialty || 'N/A'}</div>
        </div>
        <div className="row mb-3">
          <div className="col-md-3 fw-bold">Status</div>
          <div className="col-md-9">
            <span className={`badge ${
              professional.status === 'Approved' ? 'bg-success' : 
              professional.status === 'Pending' ? 'bg-warning' : 
              professional.status === 'Rejected' ? 'bg-danger' : 'bg-secondary'
            }`}>
              {professional.status}
            </span>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-3 fw-bold">Patients</div>
          <div className="col-md-9">{professional.patients}</div>
        </div>
        <div className="row mb-3">
          <div className="col-md-3 fw-bold">CV</div>
          <div className="col-md-9">
            {professional.cvUrl ? (
              <button 
                className="btn btn-sm btn-info" 
                onClick={viewCV}
              >
                <i className="bi bi-file-earmark-pdf me-1"></i> View CV
              </button>
            ) : (
              <span className="text-muted">No CV available</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalDetail; 