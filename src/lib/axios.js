import axios from 'axios';
import Cookies from 'js-cookie';
import toast from 'react-hot-toast';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
export const TOKEN_COOKIE = 'helpdesk_token';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// --- Request interceptor: attach JWT ---
api.interceptors.request.use((config) => {
  const token = Cookies.get(TOKEN_COOKIE);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- Response interceptor: centralised error handling ---
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    // Session expired / invalid token -> force re-login, but avoid loops on
    // the login request itself.
    const isAuthRoute = error?.config?.url?.includes('/auth/login');
    if (status === 401 && !isAuthRoute) {
      Cookies.remove(TOKEN_COOKIE);
      if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/login')) {
        toast.error('Your session has expired. Please log in again.');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;
