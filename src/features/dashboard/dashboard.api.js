import api from '@/lib/axios';

export const dashboardApi = {
  admin: () => api.get('/dashboard/admin').then((res) => res.data.data),
  me: () => api.get('/dashboard/me').then((res) => res.data.data),
};
