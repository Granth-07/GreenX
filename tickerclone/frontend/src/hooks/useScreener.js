// frontend/src/hooks/useScreener.js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useScreenerStore } from '../store/screenerStore.js';
import { screenerService } from '../services/screenerService.js';
import { buildScreenerPayload } from '../utils/screenerHelpers.js';

export function useScreenerFilters() {
    return useQuery({ queryKey: ['screener', 'filters'], queryFn: screenerService.getFilters, staleTime: Infinity });
}

export function useScreenerResults() {
    const { filters, sortBy, sortDir, page, perPage } = useScreenerStore();
    const payload = buildScreenerPayload(filters, sortBy, sortDir, page, perPage);
    return useQuery({
        queryKey: ['screener', 'results', payload],
        queryFn: () => screenerService.runScreener(payload),
    });
}

export function useSavedScreens() {
    return useQuery({ queryKey: ['screener', 'saved'], queryFn: screenerService.getSaved });
}

export function useDeleteScreen() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: screenerService.deleteScreen,
        onSuccess: () => qc.invalidateQueries({ queryKey: ['screener', 'saved'] }),
    });
}
