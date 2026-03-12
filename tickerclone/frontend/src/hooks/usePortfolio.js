// frontend/src/hooks/usePortfolio.js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { portfolioService } from '../services/portfolioService.js';

export function usePortfolio() {
    return useQuery({ queryKey: ['portfolio'], queryFn: portfolioService.getPortfolio });
}
export function usePortfolioScore() {
    return useQuery({ queryKey: ['portfolio', 'score'], queryFn: portfolioService.getScore });
}
export function usePortfolioRedFlags() {
    return useQuery({ queryKey: ['portfolio', 'redflags'], queryFn: portfolioService.getRedFlags });
}
export function useAddHolding() {
    const qc = useQueryClient();
    return useMutation({ mutationFn: portfolioService.addHolding, onSuccess: () => qc.invalidateQueries({ queryKey: ['portfolio'] }) });
}
export function useUpdateHolding() {
    const qc = useQueryClient();
    return useMutation({ mutationFn: ({ id, data }) => portfolioService.updateHolding(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ['portfolio'] }) });
}
export function useDeleteHolding() {
    const qc = useQueryClient();
    return useMutation({ mutationFn: portfolioService.deleteHolding, onSuccess: () => qc.invalidateQueries({ queryKey: ['portfolio'] }) });
}
