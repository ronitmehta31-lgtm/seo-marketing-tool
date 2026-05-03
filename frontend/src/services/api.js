import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const backlinksAPI = {
  generate: (data) => api.post('/api/backlinks/generate', data),
  analyze: (data) => api.post('/api/backlinks/analyze', data),
};

export const keywordsAPI = {
  research: (data) => api.post('/api/keywords/research', data),
  getAnalysis: (keyword) => api.get('/api/keywords/analysis', { params: { keyword } }),
};

export const contentAPI = {
  generate: (data) => api.post('/api/content/generate', data),
  optimize: (data) => api.post('/api/content/optimize', data),
};

export const auditAPI = {
  performAudit: (data) => api.post('/api/audit/site', data),
  getReport: (siteId) => api.get('/api/audit/report', { params: { siteId } }),
};

export const competitorAPI = {
  analyze: (data) => api.post('/api/competitor/analyze', data),
  getReport: (competitorId) => api.get('/api/competitor/report', { params: { competitorId } }),
};

export const serpAPI = {
  track: (data) => api.post('/api/serp/track', data),
  getRankings: (siteId) => api.get('/api/serp/rankings', { params: { siteId } }),
};

export default api;
