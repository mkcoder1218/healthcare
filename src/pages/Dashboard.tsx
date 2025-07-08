import React, { useEffect, useState } from 'react';
import { FiUsers, FiUserCheck, FiCalendar, FiClipboard } from 'react-icons/fi';
import { getDashboardData, DashboardStats, getActivityLogs } from '../services/dashboard.service';
import Chart from '../components/charts/Chart';
import StatusCard from '../components/cards/StatusCard';
import { Card } from 'react-bootstrap';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getDashboardData();
        setDashboardData(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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
      <div className="text-center p-5">
        <div className="text-danger mb-4">{error}</div>
        <button 
          onClick={() => window.location.reload()}
          className="btn btn-primary"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="container-fluid px-0">
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h2 className="mb-0">Dashboard Overview</h2>
            <div className="help-tip">
              <div className="d-flex align-items-start">
                <i className="bi bi-info-circle text-info me-2 mt-1"></i>
                <div>This dashboard provides an overview of key metrics and recent activities.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {dashboardData && (
        <>
          {/* Status Cards */}
          <div className="row mb-4">
            <div className="col-md-6 col-lg-3 mb-4 mb-lg-0">
              <Card className="h-100 shadow-sm">
                <Card.Body className="d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center">
                      <div className="bg-primary bg-opacity-10 p-3 rounded me-3">
                        <FiUsers className="text-primary" size={24} />
                      </div>
                      <h5 className="mb-0">Total Users</h5>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-end mt-auto">
                    <h3 className="mb-0 fw-bold">{dashboardData.userStats.total}</h3>
                    <div className="text-success small">
                      <i className="bi bi-arrow-up me-1"></i>
                      {dashboardData.userStats.increase}%
                    </div>
                  </div>
                </Card.Body>
              </Card>
              <div className="help-tip mt-2">
                <i className="bi bi-info-circle text-info me-2"></i>
                <span>Total number of registered users in the system.</span>
              </div>
            </div>

            <div className="col-md-6 col-lg-3 mb-4 mb-lg-0">
              <Card className="h-100 shadow-sm">
                <Card.Body className="d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center">
                      <div className="bg-success bg-opacity-10 p-3 rounded me-3">
                        <FiUserCheck className="text-success" size={24} />
                      </div>
                      <h5 className="mb-0">Active Professionals</h5>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-end mt-auto">
                    <h3 className="mb-0 fw-bold">{dashboardData.professionalStats.approved}</h3>
                    <div className="text-muted small">
                      of {dashboardData.professionalStats.total} total
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </div>

            <div className="col-md-6 col-lg-3 mb-4 mb-lg-0">
              <Card className="h-100 shadow-sm">
                <Card.Body className="d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center">
                      <div className="bg-warning bg-opacity-10 p-3 rounded me-3">
                        <FiCalendar className="text-warning" size={24} />
                      </div>
                      <h5 className="mb-0">Active Consultations</h5>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-end mt-auto">
                    <h3 className="mb-0 fw-bold">{dashboardData.consultationStats.active}</h3>
                    <div className="text-success small">
                      <i className="bi bi-arrow-up me-1"></i>
                      {dashboardData.consultationStats.increase}%
                    </div>
                  </div>
                </Card.Body>
              </Card>
              <div className="help-tip mt-2">
                <i className="bi bi-info-circle text-info me-2"></i>
                <span>Currently scheduled consultations that need attention.</span>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <Card className="h-100 shadow-sm">
                <Card.Body className="d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center">
                      <div className="bg-info bg-opacity-10 p-3 rounded me-3">
                        <FiClipboard className="text-info" size={24} />
                      </div>
                      <h5 className="mb-0">Completed Consultations</h5>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-end mt-auto">
                    <h3 className="mb-0 fw-bold">{dashboardData.consultationStats.completed}</h3>
                  </div>
                </Card.Body>
              </Card>
            </div>
          </div>

          {/* Charts */}
          <div className="row mb-4">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <Card className="shadow-sm h-100">
                <Card.Header>
                  <h5 className="mb-0">User Growth</h5>
                </Card.Header>
                <Card.Body>
                  <Chart 
                    type="line"
                    data={dashboardData.userGrowth}
                    xKey="date"
                    yKey="users"
                    height={300}
                  />
                </Card.Body>
              </Card>
              <div className="help-tip mt-2">
                <i className="bi bi-info-circle text-info me-2"></i>
                <span>This chart shows user registration trends over time.</span>
              </div>
            </div>

            <div className="col-lg-6">
              <Card className="shadow-sm h-100">
                <Card.Header>
                  <h5 className="mb-0">Consultations by Status</h5>
                </Card.Header>
                <Card.Body>
                  <Chart 
                    type="pie"
                    data={dashboardData.consultationsByStatus}
                    nameKey="name"
                    valueKey="value"
                    height={300}
                  />
                </Card.Body>
              </Card>
            </div>
          </div>

          {/* Recent Activity */}
          <Card className="shadow-sm">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Recent Activity</h5>
              <a href="/activity-logs" className="btn btn-sm btn-outline-primary">View All</a>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>User</th>
                      <th>Action</th>
                      <th>Time</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboardData.recentActivity.map((activity) => (
                      <tr key={activity.id}>
                        <td>{activity.user}</td>
                        <td>{activity.action}</td>
                        <td>{new Date(activity.timestamp).toLocaleString()}</td>
                        <td>{activity.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card.Body>
          </Card>
          <div className="help-tip mt-2">
            <i className="bi bi-info-circle text-info me-2"></i>
            <span>Recent administrative actions taken in the system. Click "View All" to see the complete activity log.</span>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard; 