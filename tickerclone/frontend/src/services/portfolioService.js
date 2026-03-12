// frontend/src/services/portfolioService.js
import api from './api.js';
import config from '../config/config.js';
import portfolioMock from '../mock_data/portfolio.json';
import scoreMock from '../mock_data/portfolio_score.json';
import redflagsMock from '../mock_data/portfolio_redflags.json';
import allocationMock from '../mock_data/portfolio_allocation.json';

export const portfolioService = {
    getPortfolio: () => config.isDemoMode ? Promise.resolve(portfolioMock) : api.get('/api/portfolio'),
    getScore: () => config.isDemoMode ? Promise.resolve(scoreMock) : api.get('/api/portfolio/score'),
    getRedFlags: () => config.isDemoMode ? Promise.resolve(redflagsMock) : api.get('/api/portfolio/redflags'),
    getAllocation: () => config.isDemoMode ? Promise.resolve(allocationMock) : api.get('/api/portfolio/allocation'),
    addHolding: (data) => api.post('/api/portfolio/holdings', data),
    updateHolding: (id, data) => api.put(`/api/portfolio/holdings/${id}`, data),
    deleteHolding: (id) => api.delete(`/api/portfolio/holdings/${id}`),
};
