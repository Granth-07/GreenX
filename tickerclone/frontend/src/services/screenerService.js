// frontend/src/services/screenerService.js
import api from './api.js';
import config from '../config/config.js';
import filtersMock from '../mock_data/screener_filters.json';
import resultsMock from '../mock_data/screener_results.json';
import savedMock from '../mock_data/saved_screens.json';

export const screenerService = {
    getFilters: () => config.isDemoMode ? Promise.resolve(filtersMock) : api.get('/api/screener/filters'),
    runScreener: (payload) => config.isDemoMode ? Promise.resolve(resultsMock) : api.post('/api/screener/run', payload),
    getSaved: () => config.isDemoMode ? Promise.resolve(savedMock) : api.get('/api/screener/saved'),
    saveScreen: (data) => api.post('/api/screener/saved', data),
    deleteScreen: (id) => api.delete(`/api/screener/saved/${id}`),
};
