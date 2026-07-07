import api from '@/lib/axios';

export const authApi = {
  login: (payload) => api.post('/auth/login', payload).then((res) => res.data.data),
  logout: () => api.post('/auth/logout').then((res) => res.data.data),
  changePassword: (payload) =>
    api.patch('/auth/change-password', payload).then((res) => res.data.data),
  getMe: () => api.get('/users/me').then((res) => res.data.data),
};
