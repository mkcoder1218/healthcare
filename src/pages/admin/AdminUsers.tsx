import React from 'react';

const AdminUsers: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Users Management</h1>
      <p className="text-gray-600">This page will allow managing admin users.</p>
      
      <div className="bg-white shadow rounded-lg p-6">
        <p>Admin users list will be displayed here.</p>
      </div>
    </div>
  );
};

export default AdminUsers; 