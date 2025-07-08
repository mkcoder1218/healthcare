import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllConsultations, Consultation, updateConsultationStatus } from '../../services/consultations.service';
import Pagination from '../../components/Pagination';

const ConsultationsList = () => {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [updateLoading, setUpdateLoading] = useState<number | null>(null);
  const limit = 10;

  useEffect(() => {
    const fetchConsultations = async () => {
      try {
        setLoading(true);
        const data = await getAllConsultations(page, limit);
        setConsultations(data.consultations);
        setTotalPages(Math.ceil(data.total / limit));
        setError(null);
      } catch (err) {
        console.error("Error fetching consultations:", err);
        setError("Failed to load consultations. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchConsultations();
  }, [page]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      setUpdateLoading(id);
      await updateConsultationStatus(id, status);
      
      // Update local state
      setConsultations(consultations.map(consultation => 
        consultation.id === id ? { ...consultation, status } : consultation
      ));
    } catch (err) {
      console.error(`Error updating status for consultation ${id}:`, err);
      setError("Failed to update consultation status. Please try again.");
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
        <h1 className="text-2xl font-semibold">Consultations Management</h1>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Professional</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center">
                    <div className="flex justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-primary-500"></div>
                    </div>
                  </td>
                </tr>
              ) : consultations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center text-gray-500">No consultations found</td>
                </tr>
              ) : (
                consultations.map((consultation) => (
                  <tr key={consultation.id} className={consultation.professional === 'Unassigned' ? 'bg-yellow-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{consultation.patient}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {consultation.professional === 'Unassigned' ? (
                        <span className="text-yellow-600 font-medium">Unassigned</span>
                      ) : (
                        <span className="text-gray-500">{consultation.professional}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{consultation.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{consultation.time}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{consultation.duration} min</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                        ${consultation.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                        consultation.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' : 
                        consultation.status === 'Cancelled' ? 'bg-red-100 text-red-800' : 
                        'bg-yellow-100 text-yellow-800'}`}>
                        {consultation.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-3">
                        <Link to={`/consultations/${consultation.id}`} className="text-indigo-600 hover:text-indigo-900">
                          View
                        </Link>
                        {consultation.professional === 'Unassigned' && (
                          <Link to={`/consultations/${consultation.id}`} className="text-orange-600 hover:text-orange-900">
                            Assign
                          </Link>
                        )}
                        {updateLoading === consultation.id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-primary-500"></div>
                        ) : consultation.status === 'Pending' ? (
                          <button 
                            onClick={() => handleStatusChange(consultation.id, 'Scheduled')}
                            className="text-blue-600 hover:text-blue-900"
                            disabled={consultation.professional === 'Unassigned'}
                            title={consultation.professional === 'Unassigned' ? 'Assign a professional first' : ''}
                          >
                            Schedule
                          </button>
                        ) : consultation.status === 'Scheduled' ? (
                          <button 
                            onClick={() => handleStatusChange(consultation.id, 'Completed')}
                            className="text-green-600 hover:text-green-900"
                          >
                            Complete
                          </button>
                        ) : consultation.status !== 'Cancelled' ? (
                          <button 
                            onClick={() => handleStatusChange(consultation.id, 'Cancelled')}
                            className="text-red-600 hover:text-red-900"
                          >
                            Cancel
                          </button>
                        ) : null}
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

export default ConsultationsList; 