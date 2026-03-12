// frontend/src/store/screenerStore.js
import { create } from 'zustand';
import { DEFAULT_COLUMNS } from '../utils/screenerHelpers.js';

export const useScreenerStore = create((set) => ({
    filters: [],
    visibleColumns: DEFAULT_COLUMNS,
    sortBy: 'market_cap',
    sortDir: 'desc',
    page: 1,
    perPage: 50,

    setFilter: (filter) => set((s) => {
        const idx = s.filters.findIndex(f => f.id === filter.id);
        const filters = idx >= 0
            ? s.filters.map((f, i) => i === idx ? filter : f)
            : [...s.filters, filter];
        return { filters, page: 1 };
    }),
    removeFilter: (id) => set((s) => ({ filters: s.filters.filter(f => f.id !== id), page: 1 })),
    clearFilters: () => set({ filters: [], page: 1 }),
    setSort: (by, dir) => set({ sortBy: by, sortDir: dir, page: 1 }),
    setPage: (page) => set({ page }),
    setColumns: (cols) => set({ visibleColumns: cols }),
}));
