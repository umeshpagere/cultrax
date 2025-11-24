import api from './apiClient';

export const fetchLeaderboard = (range = 'weekly') =>
  api.get('/leaderboard', { params: { range } });


