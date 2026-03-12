// frontend/src/store/portfolioStore.js
import { create } from 'zustand';

export const usePortfolioStore = create((set) => ({
    holdings: [],
    summary: null,
    setHoldings: (h) => set({ holdings: h }),
    setSummary: (s) => set({ summary: s }),
    addHolding: (h) => set((s) => ({ holdings: [...s.holdings, h] })),
    removeHolding: (id) => set((s) => ({ holdings: s.holdings.filter(h => h.id !== id) })),
    updateHolding: (id, data) => set((s) => ({
        holdings: s.holdings.map(h => h.id === id ? { ...h, ...data } : h),
    })),
}));
