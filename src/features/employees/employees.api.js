import api from '@/lib/axios';

export const employeesApi = {
  list: (params) => api.get('/users', { params }).then((res) => res.data.data),
  getById: (id) => api.get(`/users/${id}`).then((res) => res.data.data),
  create: (payload) => api.post('/users', payload).then((res) => res.data.data),
  update: ({ id, payload }) => api.patch(`/users/${id}`, payload).then((res) => res.data.data),
  remove: (id) => api.delete(`/users/${id}`).then((res) => res.data.data),
};
