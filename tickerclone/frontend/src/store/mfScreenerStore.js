// frontend/src/store/mfScreenerStore.js
import { create } from 'zustand';

export const useMFScreenerStore = create((set) => ({
    filters: [],
    sortBy: 'aum',
    sortDir: 'desc',
    page: 1,
    perPage: 50,

    setFilter: (f) => set((s) => {
        const idx = s.filters.findIndex(x => x.id === f.id);
        const filters = idx >= 0 ? s.filters.map((x, i) => i === idx ? f : x) : [...s.filters, f];
        return { filters, page: 1 };
    }),
    removeFilter: (id) => set((s) => ({ filters: s.filters.filter(f => f.id !== id), page: 1 })),
    clearFilters: () => set({ filters: [], page: 1 }),
    setSort: (by, dir) => set({ sortBy: by, sortDir: dir, page: 1 }),
    setPage: (p) => set({ page: p }),
}));
