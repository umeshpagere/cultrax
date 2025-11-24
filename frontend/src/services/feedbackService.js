import api from './apiClient';

export const submitFeedback = (payload) => api.post('/feedback', payload);

export const fetchFeedback = () => api.get('/feedback');


