// frontend/src/services/searchService.js
import api from './api.js';
import config from '../config/config.js';
import stocksList from '../mock_data/stocks_list.json';
import mfList from '../mock_data/mf_list.json';

export const searchService = {
    search: async (query) => {
        if (query.length < 2) return { stocks: [], mf: [] };
        if (config.isDemoMode) {
            const q = query.toLowerCase();
            const stocks = (stocksList.slice ? stocksList : stocksList.data || [])
                .filter(s => s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q))
                .slice(0, 10);
            const mf = (mfList.slice ? mfList : mfList.data || [])
                .filter(f => f.name.toLowerCase().includes(q))
                .slice(0, 10);
            return { stocks, mf };
        }
        return api.get('/api/search', { params: { q: query } });
    },
};
