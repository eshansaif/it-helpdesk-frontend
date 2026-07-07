/**
 * Extracts a human-readable message from an Axios error thrown by our API.
 * Falls back gracefully when the backend is unreachable or returns something
 * unexpected.
 */
export const getErrorMessage = (error) => {
  if (!error) return 'Something went wrong';

  const data = error?.response?.data;

  if (data?.errors?.length) {
    return data.errors.map((e) => e.message).join(', ');
  }

  if (data?.message) return data.message;

  if (error.code === 'ERR_NETWORK') {
    return 'Cannot reach the server. Please check your connection.';
  }

  return error.message || 'Something went wrong';
};
