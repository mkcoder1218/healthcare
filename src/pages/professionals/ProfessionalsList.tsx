import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllProfessionals, Professional, updateProfessionalStatus } from '../../services/professionals.service';
import Pagination from '../../components/Pagination';

const ProfessionalsList = () => {
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [updateLoading, setUpdateLoading] = useState<number | null>(null);
  const limit = 10;

  useEffect(() => {
    const fetchProfessionals = async () => {
      try {
        setLoading(true);
        const data = await getAllProfessionals(page, limit);
        setProfessionals(data.professionals);
        setTotalPages(Math.ceil(data.total / limit));
        setError(null);
      } catch (err) {
        console.error("Error fetching professionals:", err);
        setError("Failed to load professionals. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfessionals();
  }, [page]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      setUpdateLoading(id);
      await updateProfessionalStatus(id, status);
      
      // Update local state
      setProfessionals(professionals.map(professional => 
        professional.id === id ? { ...professional, status } : professional
      ));
    } catch (err) {
      console.error(`Error updating status for professional ${id}:`, err);
      setError("Failed to update professional status. Please try again.");
    } finally {
      setUpdateLoading(null);
    }
  };

  if (loading && page === 1) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Professionals Management</h1>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <div className="flex">
            <div>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Specialty</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patients</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center">
                    <div className="flex justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-primary-500"></div>
                    </div>
                  </td>
                </tr>
              ) : professionals.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">No professionals found</td>
                </tr>
              ) : (
                professionals.map((professional) => (
                  <tr key={professional.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{professional.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{professional.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{professional.specialty}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                        ${professional.status === 'Approved' ? 'bg-green-100 text-green-800' : 
                        professional.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-red-100 text-red-800'}`}>
                        {professional.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{professional.patients}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-3">
                        <Link to={`/professionals/${professional.id}`} className="text-indigo-600 hover:text-indigo-900">
                          View
                        </Link>
                        {updateLoading === professional.id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-primary-500"></div>
                        ) : professional.status === 'Pending' ? (
                          <button 
                            onClick={() => handleStatusChange(professional.id, 'Approved')}
                            className="text-green-600 hover:text-green-900"
                          >
                            Approve
                          </button>
                        ) : professional.status === 'Approved' ? (
                          <button 
                            onClick={() => handleStatusChange(professional.id, 'Rejected')}
                            className="text-red-600 hover:text-red-900"
                          >
                            Reject
                          </button>
                        ) : (
                          <button 
                            onClick={() => handleStatusChange(professional.id, 'Pending')}
                            className="text-yellow-600 hover:text-yellow-900"
                          >
                            Pending
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {totalPages > 1 && (
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfessionalsList; 