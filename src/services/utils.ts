import axios from 'axios';

// Handle API errors
export const handleError = (error: any): Error => {
  if (axios.isAxiosError(error)) {
    // Handle Axios errors
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      const message = error.response.data?.message || 'An error occurred';
      return new Error(message);
    } else if (error.request) {
      // The request was made but no response was received
      return new Error('No response received from server');
    } else {
      // Something happened in setting up the request
      return new Error('Error setting up the request');
    }
  }
  
  // Handle non-Axios errors
  return error instanceof Error ? error : new Error('An unknown error occurred');
}; 