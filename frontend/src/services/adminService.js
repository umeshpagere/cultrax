import api from './apiClient';

export const fetchAdminStats = () => api.get('/admin/stats');

export const seedSampleData = () => api.post('/admin/seed');


