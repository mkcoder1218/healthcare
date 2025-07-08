import React, { useState, useEffect } from 'react';
import { UserService } from '../services/user.service';
import { ProfessionalService } from '../services/professional.service';

const Dashboard: React.FC = () => {
  const [statistics, setStatistics] = useState({
    totalUsers: 0,
    activeProfessionals: 0,
    pendingAppointments: 0,
    completedSessions: 0,
  });
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // In a real implementation, you would have a dedicated dashboard endpoint
        // For now, we'll fetch users and professionals separately
        
        const users = await UserService.getAllUsers();
        const professionals = await ProfessionalService.getAllProfessionals();
        
        // Update statistics with real data
        setStatistics({
          totalUsers: users.length || 0,
          activeProfessionals: professionals.length || 0,
          pendingAppointments: 23, // This would come from an API in a real app
          completedSessions: 156,  // This would come from an API in a real app
        });
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);
  
  // Format the statistics for display
  const formattedStats = [
    { 
      name: 'Total Users', 
      value: statistics.totalUsers.toLocaleString(), 
      icon: '👥', 
      color: 'bg-blue-100 text-blue-800' 
    },
    { 
      name: 'Active Professionals', 
      value: statistics.activeProfessionals.toLocaleString(), 
      icon: '👨‍⚕️', 
      color: 'bg-green-100 text-green-800' 
    },
    { 
      name: 'Pending Appointments', 
      value: statistics.pendingAppointments.toLocaleString(), 
      icon: '📅', 
      color: 'bg-yellow-100 text-yellow-800' 
    },
    { 
      name: 'Completed Sessions', 
      value: statistics.completedSessions.toLocaleString(), 
      icon: '✓', 
      color: 'bg-purple-100 text-purple-800' 
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      
      {loading ? (
        <div className="text-center py-8">Loading dashboard data...</div>
      ) : (
        <>
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {formattedStats.map((stat) => (
              <div key={stat.name} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-sm font-medium text-gray-500">{stat.name}</h2>
                    <p className="mt-2 text-3xl font-semibold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.color}`}>
                    <span className="text-xl">{stat.icon}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="bg-green-100 p-2 rounded-full mr-4">✓</div>
                <div>
                  <p className="font-medium">New appointment confirmed</p>
                  <p className="text-sm text-gray-500">10 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="bg-blue-100 p-2 rounded-full mr-4">👤</div>
                <div>
                  <p className="font-medium">New user registered</p>
                  <p className="text-sm text-gray-500">1 hour ago</p>
                </div>
              </div>
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="bg-yellow-100 p-2 rounded-full mr-4">📝</div>
                <div>
                  <p className="font-medium">Feedback submitted</p>
                  <p className="text-sm text-gray-500">2 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard; 