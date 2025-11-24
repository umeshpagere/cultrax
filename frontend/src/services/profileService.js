import api from './apiClient';

export const fetchProfileStats = () => api.get('/users/profile/stats');

export const fetchRecentAttempts = () => api.get('/users/attempts/recent');

