// frontend/src/services/mfService.js
import api from './api.js';
import config from '../config/config.js';
import mfList from '../mock_data/mf_list.json';
import mfDetail from '../mock_data/mf_detail_PPFAS.json';
import mfHoldings from '../mock_data/mf_holdings_PPFAS.json';
import mfReturns from '../mock_data/mf_returns_PPFAS.json';
import mfScreenerRes from '../mock_data/mf_screener_results.json';

export const mfService = {
    list: (params) => config.isDemoMode ? Promise.resolve(mfList) : api.get('/api/mf', { params }),
    getDetail: (id) => config.isDemoMode ? Promise.resolve(mfDetail) : api.get(`/api/mf/${id}`),
    getHoldings: (id) => config.isDemoMode ? Promise.resolve(mfHoldings) : api.get(`/api/mf/${id}/holdings`),
    getReturns: (id) => config.isDemoMode ? Promise.resolve(mfReturns) : api.get(`/api/mf/${id}/returns`),
    runScreener: (payload) => config.isDemoMode ? Promise.resolve(mfScreenerRes) : api.post('/api/mf/screener/run', payload),
};
