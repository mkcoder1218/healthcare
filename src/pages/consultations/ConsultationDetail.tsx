import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { getConsultationById, assignProfessionalToConsultation } from '../../services/consultations.service';

interface Consultation {
  id: number;
  userId: number;
  professionalId: number | null;
  status: string;
  date: string;
  startTime: string;
  endTime: string;
  notes: string;
  user: {
    name: string;
    email: string;
  };
  professional: {
    name: string;
    specialty: string;
  } | null;
}

interface Professional {
  id: number;
  name: string;
  specialty: string;
  status: string;
}

const ConsultationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [consultation, setConsultation] = useState<Consultation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [loadingProfessionals, setLoadingProfessionals] = useState(false);
  const [selectedProfessionalId, setSelectedProfessionalId] = useState<number | null>(null);
  const [assigningProfessional, setAssigningProfessional] = useState(false);
  const [assignmentSuccess, setAssignmentSuccess] = useState(false);
  const [assignmentError, setAssignmentError] = useState<string | null>(null);
  const [professionalPage, setProfessionalPage] = useState(1);
  const [totalProfessionalPages, setTotalProfessionalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const professionalsPerPage = 10;

  useEffect(() => {
    const fetchConsultation = async () => {
      try {
        const consultationData = await getConsultationById(parseInt(id as string));
        setConsultation(consultationData as any);
        setSelectedProfessionalId(consultationData.professionalId || null);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching consultation:', err);
        setError('Failed to load consultation details');
        setLoading(false);
      }
    };

    fetchConsultation();
  }, [id]);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch approved professionals
  useEffect(() => {
    const fetchProfessionals = async () => {
      setLoadingProfessionals(true);
      try {
        const response = await axios.get('/api/admin/professionals', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          params: {
            page: professionalPage,
            limit: professionalsPerPage,
            search: debouncedSearchTerm
          }
        });
        
        // Check if professionals exist in the response
        if (response.data && response.data.professionals) {
          // Filter only approved professionals
          const approvedProfessionals = response.data.professionals.filter(
            (prof: Professional) => prof.status.toLowerCase() === 'approved'
          );
          
          setProfessionals(approvedProfessionals);
          
          // Calculate total pages
          const totalCount = response.data.total || approvedProfessionals.length;
          setTotalProfessionalPages(Math.ceil(totalCount / professionalsPerPage));
        } else {
          console.error('Invalid response format:', response.data);
          setProfessionals([]);
        }
        
        setLoadingProfessionals(false);
      } catch (err) {
        console.error('Error fetching professionals:', err);
        setLoadingProfessionals(false);
        setProfessionals([]);
      }
    };

    fetchProfessionals();
  }, [professionalPage, debouncedSearchTerm]);

  const handleAssignProfessional = async () => {
    if (!selectedProfessionalId) {
      setAssignmentError('Please select a professional');
      return;
    }

    setAssigningProfessional(true);
    setAssignmentError(null);
    setAssignmentSuccess(false);

    try {
      const updatedConsultation = await assignProfessionalToConsultation(
        parseInt(id as string),
        selectedProfessionalId
      );

      // Update the consultation state with the new data
      setConsultation(updatedConsultation as any);
      setAssignmentSuccess(true);
      setAssigningProfessional(false);
    } catch (err: any) {
      console.error('Error assigning professional:', err);
      setAssignmentError(err.response?.data?.message || 'Failed to assign professional');
      setAssigningProfessional(false);
    }
  };

  const handleProfessionalPageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= totalProfessionalPages) {
      setProfessionalPage(newPage);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">Error!</strong>
        <span className="block sm:inline"> {error}</span>
      </div>
    );
  }

  if (!consultation) {
    return (
      <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">Not Found!</strong>
        <span className="block sm:inline"> Consultation not found</span>
      </div>
    );
  }

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Consultation Details
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            ID: {consultation.id}
          </p>
        </div>
        <Link to="/consultations" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          Back to List
        </Link>
      </div>
      <div className="border-t border-gray-200">
        <dl>
          <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Status</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                ${consultation.status === 'SCHEDULED' || consultation.status === 'Scheduled' ? 'bg-green-100 text-green-800' : 
                  consultation.status === 'COMPLETED' || consultation.status === 'Completed' ? 'bg-blue-100 text-blue-800' : 
                  consultation.status === 'CANCELLED' || consultation.status === 'Cancelled' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                {consultation.status}
              </span>
            </dd>
          </div>
          <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">User</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {consultation.user?.name || 'N/A'} ({consultation.user?.email || 'N/A'})
            </dd>
          </div>
          <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Professional</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {consultation.professional ? (
                <span>
                  {consultation.professional.name} ({consultation.professional.specialty})
                </span>
              ) : (
                <span className="text-yellow-600 font-medium">Unassigned</span>
              )}
              
              {/* Professional Assignment Section */}
              <div className="mt-3">
                <div className="flex flex-col space-y-3">
                  {/* Search input */}
                  <div className="relative">
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="Search professionals..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Professionals dropdown */}
                  <div className="relative">
                    <select
                      className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                      value={selectedProfessionalId || ''}
                      onChange={(e) => setSelectedProfessionalId(Number(e.target.value) || null)}
                      disabled={assigningProfessional}
                    >
                      <option value="">Select a professional</option>
                      {professionals.map((prof) => (
                        <option key={prof.id} value={prof.id}>
                          {prof.name} - {prof.specialty}
                        </option>
                      ))}
                    </select>
                    {loadingProfessionals && (
                      <div className="absolute right-2 top-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-indigo-500"></div>
                      </div>
                    )}
                  </div>
                  
                  {/* Pagination controls */}
                  {totalProfessionalPages > 1 && (
                    <div className="flex justify-between items-center">
                      <button
                        onClick={() => handleProfessionalPageChange(professionalPage - 1)}
                        disabled={professionalPage === 1 || loadingProfessionals}
                        className={`px-2 py-1 text-sm rounded ${professionalPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-indigo-600 hover:bg-indigo-50'}`}
                      >
                        Previous
                      </button>
                      <span className="text-sm text-gray-700">
                        Page {professionalPage} of {totalProfessionalPages}
                      </span>
                      <button
                        onClick={() => handleProfessionalPageChange(professionalPage + 1)}
                        disabled={professionalPage === totalProfessionalPages || loadingProfessionals}
                        className={`px-2 py-1 text-sm rounded ${professionalPage === totalProfessionalPages ? 'text-gray-400 cursor-not-allowed' : 'text-indigo-600 hover:bg-indigo-50'}`}
                      >
                        Next
                      </button>
                    </div>
                  )}
                  
                  {professionals.length === 0 && !loadingProfessionals && (
                    <p className="text-sm text-gray-500">No approved professionals found.</p>
                  )}
                  
                  <button
                    type="button"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    onClick={handleAssignProfessional}
                    disabled={assigningProfessional || !selectedProfessionalId}
                  >
                    {assigningProfessional ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Assigning...
                      </>
                    ) : (
                      'Assign Professional'
                    )}
                  </button>
                </div>
                {assignmentSuccess && (
                  <p className="mt-2 text-sm text-green-600">Professional successfully assigned!</p>
                )}
                {assignmentError && (
                  <p className="mt-2 text-sm text-red-600">{assignmentError}</p>
                )}
              </div>
            </dd>
          </div>
          <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Date</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {new Date(consultation.date).toLocaleDateString()}
            </dd>
          </div>
          <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Time</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {consultation.startTime} - {consultation.endTime}
            </dd>
          </div>
          <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Notes</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {consultation.notes || 'No notes available'}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default ConsultationDetail; 