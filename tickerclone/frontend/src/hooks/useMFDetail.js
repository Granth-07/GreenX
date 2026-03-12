// frontend/src/hooks/useMFDetail.js
import { useQuery } from '@tanstack/react-query';
import { mfService } from '../services/mfService.js';

export function useMFDetail(id) {
    return useQuery({ queryKey: ['mf', id], queryFn: () => mfService.getDetail(id), enabled: Boolean(id) });
}
export function useMFHoldings(id) {
    return useQuery({ queryKey: ['mf', id, 'holdings'], queryFn: () => mfService.getHoldings(id), enabled: Boolean(id) });
}
export function useMFReturns(id) {
    return useQuery({ queryKey: ['mf', id, 'returns'], queryFn: () => mfService.getReturns(id), enabled: Boolean(id) });
}
