// frontend/src/hooks/useWatchlist.js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { watchlistService } from '../services/watchlistService.js';

export function useWatchlists() {
    return useQuery({ queryKey: ['watchlists'], queryFn: watchlistService.getAll });
}
export function useAddWatchlistItem() {
    const qc = useQueryClient();
    return useMutation({ mutationFn: ({ id, symbol }) => watchlistService.addItem(id, symbol), onSuccess: () => qc.invalidateQueries({ queryKey: ['watchlists'] }) });
}
export function useRemoveWatchlistItem() {
    const qc = useQueryClient();
    return useMutation({ mutationFn: ({ id, symbol }) => watchlistService.removeItem(id, symbol), onSuccess: () => qc.invalidateQueries({ queryKey: ['watchlists'] }) });
}
