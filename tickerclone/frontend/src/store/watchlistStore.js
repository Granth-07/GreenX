// frontend/src/store/watchlistStore.js
import { create } from 'zustand';

export const useWatchlistStore = create((set) => ({
    watchlists: [],
    activeId: null,
    setWatchlists: (w) => set({ watchlists: w }),
    setActiveId: (id) => set({ activeId: id }),
    addWatchlist: (w) => set((s) => ({ watchlists: [...s.watchlists, w] })),
    removeWatchlist: (id) => set((s) => ({ watchlists: s.watchlists.filter(w => w.id !== id) })),
    updateWatchlist: (id, data) => set((s) => ({
        watchlists: s.watchlists.map(w => w.id === id ? { ...w, ...data } : w),
    })),
}));
