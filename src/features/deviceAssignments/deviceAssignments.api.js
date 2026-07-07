import api from '@/lib/axios';

export const deviceAssignmentsApi = {
  list: (params) => api.get('/device-assignments', { params }).then((res) => res.data.data),
  getById: (id) => api.get(`/device-assignments/${id}`).then((res) => res.data.data),
  assign: (payload) => api.post('/device-assignments', payload).then((res) => res.data.data),
  returnDevice: ({ id, remarks }) =>
    api.patch(`/device-assignments/${id}/return`, { remarks }).then((res) => res.data.data),
  myDevices: (params) =>
    api.get('/device-assignments/my-devices', { params }).then((res) => res.data.data),
};
