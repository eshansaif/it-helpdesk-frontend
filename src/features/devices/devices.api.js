import api from '@/lib/axios';

export const devicesApi = {
  list: (params) => api.get('/devices', { params }).then((res) => res.data.data),
  getById: (id) => api.get(`/devices/${id}`).then((res) => res.data.data),
  create: (payload) => api.post('/devices', payload).then((res) => res.data.data),
  update: ({ id, payload }) => api.patch(`/devices/${id}`, payload).then((res) => res.data.data),
  remove: (id) => api.delete(`/devices/${id}`).then((res) => res.data.data),
};
