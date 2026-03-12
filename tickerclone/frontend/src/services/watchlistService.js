// frontend/src/services/watchlistService.js
import api from './api.js';
import config from '../config/config.js';
import watchlistsMock from '../mock_data/watchlists.json';

export const watchlistService = {
    getAll: () => config.isDemoMode ? Promise.resolve(watchlistsMock) : api.get('/api/watchlist'),
    create: (name) => api.post('/api/watchlist', { name }),
    rename: (id, name) => api.put(`/api/watchlist/${id}`, { name }),
    remove: (id) => api.delete(`/api/watchlist/${id}`),
    addItem: (id, symbol) => api.post(`/api/watchlist/${id}/items`, { symbol }),
    removeItem: (id, symbol) => api.delete(`/api/watchlist/${id}/items/${symbol}`),
};
