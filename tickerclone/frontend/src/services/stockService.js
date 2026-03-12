// frontend/src/services/stockService.js
import api from './api.js';
import config from '../config/config.js';
import stockDetail from '../mock_data/stock_detail_RELIANCE.json';
import stockFinancials from '../mock_data/stock_financials_RELIANCE.json';
import stockRatios from '../mock_data/stock_ratios_RELIANCE.json';
import stockPeers from '../mock_data/stock_peers_RELIANCE.json';
import stockShareholding from '../mock_data/stock_shareholding_RELIANCE.json';
import stockNews from '../mock_data/stock_news.json';

export const stockService = {
    getStock: (symbol) => config.isDemoMode ? Promise.resolve(stockDetail) : api.get(`/api/stocks/${symbol}`),
    getFinancials: (symbol, type = 'income', period = 'annual') =>
        config.isDemoMode ? Promise.resolve(stockFinancials) : api.get(`/api/stocks/${symbol}/financials`, { params: { type, period } }),
    getRatios: (symbol) => config.isDemoMode ? Promise.resolve(stockRatios) : api.get(`/api/stocks/${symbol}/ratios`),
    getPeers: (symbol) => config.isDemoMode ? Promise.resolve(stockPeers) : api.get(`/api/stocks/${symbol}/peers`),
    getNews: (symbol) => config.isDemoMode ? Promise.resolve(stockNews) : api.get(`/api/stocks/${symbol}/news`),
    getShareholding: (symbol) => config.isDemoMode ? Promise.resolve(stockShareholding) : api.get(`/api/stocks/${symbol}/shareholding`),
};
