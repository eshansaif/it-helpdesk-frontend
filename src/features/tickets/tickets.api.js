import api from '@/lib/axios';

export const ticketsApi = {
  list: (params) => api.get('/tickets', { params }).then((res) => res.data.data),
  getById: (id) => api.get(`/tickets/${id}`).then((res) => res.data.data),

  /** Ticket creation always goes through multipart/form-data (optional attachment). */
  create: (payload) => {
    const formData = new FormData();
    formData.append('subject', payload.subject);
    formData.append('category', payload.category);
    formData.append('description', payload.description);
    if (payload.priority) formData.append('priority', payload.priority);
    if (payload.attachment) formData.append('attachment', payload.attachment);

    return api
      .post('/tickets', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data.data);
  },

  update: ({ id, payload }) => api.patch(`/tickets/${id}`, payload).then((res) => res.data.data),
  remove: (id) => api.delete(`/tickets/${id}`).then((res) => res.data.data),
  changeStatus: ({ id, status }) =>
    api.patch(`/tickets/${id}/status`, { status }).then((res) => res.data.data),
  assign: ({ id, assignedTo }) =>
    api.patch(`/tickets/${id}/assign`, { assignedTo }).then((res) => res.data.data),

  listComments: (id) => api.get(`/tickets/${id}/comments`).then((res) => res.data.data),
  addComment: ({ id, message }) =>
    api.post(`/tickets/${id}/comments`, { message }).then((res) => res.data.data),
};
