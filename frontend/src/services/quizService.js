import api from './apiClient';

export const fetchQuizzes = (filters) =>
  api.get('/quizzes', {
    params: filters,
  });

export const fetchQuizById = (quizId) => api.get(`/quizzes/${quizId}`);

export const createQuiz = (payload) => api.post('/quizzes', payload);

export const createQuestion = (quizId, payload) =>
  api.post(`/quizzes/${quizId}/questions`, payload);

export const startAttempt = (quizId) => api.post(`/quizzes/${quizId}/attempts`);

export const submitAttempt = (quizId, payload) =>
  api.post(`/quizzes/${quizId}/attempts/submit`, payload);


