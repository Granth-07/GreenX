// frontend/src/services/marketService.js
import api from './api.js';
import config from '../config/config.js';
import mmiMock from '../mock_data/mmi.json';
import indicesMock from '../mock_data/market_indices.json';
import moversMock from '../mock_data/market_movers.json';
import fiiDiiMock from '../mock_data/market_fiidii.json';
import week52Mock from '../mock_data/market_52w.json';

export const marketService = {
    getIndices: () => config.isDemoMode ? Promise.resolve(indicesMock) : api.get('/api/market/indices'),
    getMMI: () => config.isDemoMode ? Promise.resolve(mmiMock) : api.get('/api/market/mmi'),
    getMovers: (type = 'top_gainers', exchange = 'NSE', limit = 10) =>
        config.isDemoMode ? Promise.resolve(moversMock[type] || []) : api.get('/api/market/movers', { params: { type, exchange, limit } }),
    getSectors: () => config.isDemoMode ? Promise.resolve([]) : api.get('/api/market/sectors'),
    getFiiDii: () => config.isDemoMode ? Promise.resolve(fiiDiiMock) : api.get('/api/market/fiidii'),
    get52Week: (type = 'high') => config.isDemoMode ? Promise.resolve(week52Mock) : api.get('/api/market/52w', { params: { type } }),
};
