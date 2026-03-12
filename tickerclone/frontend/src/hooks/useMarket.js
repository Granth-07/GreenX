// frontend/src/hooks/useMarket.js
import { useQuery } from '@tanstack/react-query';
import { marketService } from '../services/marketService.js';
import api from '../services/api.js';
import config from '../config/config.js';

// Pre-existing
export function useMarketIndices() {
    return useQuery({ queryKey: ['market', 'indices'], queryFn: marketService.getIndices, refetchInterval: 60_000 });
}
export function useMMI() {
    return useQuery({ queryKey: ['market', 'mmi'], queryFn: marketService.getMMI });
}
export function useMovers(type = 'top_gainers', exchange = 'NSE') {
    return useQuery({ queryKey: ['market', 'movers', type, exchange], queryFn: () => marketService.getMovers(type, exchange), refetchInterval: 60_000 });
}
export function useSectors() {
    return useQuery({ queryKey: ['market', 'sectors'], queryFn: marketService.getSectors });
}
export function useFiiDii() {
    return useQuery({ queryKey: ['market', 'fiidii'], queryFn: marketService.getFiiDii });
}

// Added for Stock Detail
export function useStockQuote(symbol) {
    return useQuery({
        queryKey: ['stock', symbol],
        queryFn: async () => {
            if (config.isDemoMode) {
                // Fetch from screener mock for demo
                const res = await api.get('/api/screener/results');
                const stock = res.data.find(s => s.symbol === symbol);
                if (!stock) throw new Error("Stock not found in mock data");
                
                // Add extended detail mock data
                return {
                    ...stock,
                    exchange: 'NSE',
                    sector: stock.sector || 'Technology',
                    low_52w: stock.cmp * 0.6,
                    high_52w: stock.cmp * 1.2,
                    pb: 4.2,
                    dividend_yield: 1.5,
                    debt_to_equity: 0.1,
                    shareholding: { promoters: 55, fii: 20, dii: 15, public: 10 }
                };
            }
            return api.get(`/api/stocks/${symbol}`);
        },
        enabled: !!symbol
    });
}

// Added for Stock Detail Charting
export function useHistoricalData(symbol, timeRange) {
    return useQuery({
        queryKey: ['history', symbol, timeRange],
        queryFn: async () => {
             // In a real app this hits an OHLCV endpoint
             // For demo, we generate realistic looking OHLC data on the fly
             const days = timeRange === '1M' ? 30 : timeRange === '6M' ? 180 : timeRange === '1Y' ? 365 : timeRange === '5Y' ? 1825 : 365;
             let basePrice = 1000 + Math.random() * 2000;
             const prices = [];
             const volumes = [];
             const now = new Date();
             
             for (let i = days; i >= 0; i--) {
                 const d = new Date(now);
                 d.setDate(d.getDate() - i);
                 // Skip weekends
                 if (d.getDay() === 0 || d.getDay() === 6) continue;
                 
                 const dt = d.toISOString().split('T')[0];
                 const volatility = basePrice * 0.02;
                 const open = basePrice + (Math.random() - 0.5) * volatility;
                 const close = open + (Math.random() - 0.5) * volatility;
                 const high = Math.max(open, close) + Math.random() * volatility * 0.5;
                 const low = Math.min(open, close) - Math.random() * volatility * 0.5;
                 
                 prices.push({ time: dt, open, high, low, close });
                 volumes.push({ time: dt, value: Math.floor(Math.random() * 1000000) + 500000, color: close >= open ? 'rgba(38, 166, 154, 0.5)' : 'rgba(239, 83, 80, 0.5)' });
                 
                 basePrice = close; // brownian motion
             }
             return { prices, volumes };
        },
        enabled: !!symbol
    });
}
