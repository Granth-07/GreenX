// frontend/src/hooks/useStockDetail.js
import { useQuery } from '@tanstack/react-query';
import { stockService } from '../services/stockService.js';

export function useStock(symbol) {
    return useQuery({ queryKey: ['stock', symbol], queryFn: () => stockService.getStock(symbol), enabled: Boolean(symbol) });
}
export function useStockFinancials(symbol, type = 'income', period = 'annual') {
    return useQuery({ queryKey: ['stock', symbol, 'financials', type, period], queryFn: () => stockService.getFinancials(symbol, type, period), enabled: Boolean(symbol) });
}
export function useStockRatios(symbol) {
    return useQuery({ queryKey: ['stock', symbol, 'ratios'], queryFn: () => stockService.getRatios(symbol), enabled: Boolean(symbol) });
}
export function useStockPeers(symbol) {
    return useQuery({ queryKey: ['stock', symbol, 'peers'], queryFn: () => stockService.getPeers(symbol), enabled: Boolean(symbol) });
}
export function useStockNews(symbol) {
    return useQuery({ queryKey: ['stock', symbol, 'news'], queryFn: () => stockService.getNews(symbol), enabled: Boolean(symbol) });
}
export function useStockShareholding(symbol) {
    return useQuery({ queryKey: ['stock', symbol, 'shareholding'], queryFn: () => stockService.getShareholding(symbol), enabled: Boolean(symbol) });
}
