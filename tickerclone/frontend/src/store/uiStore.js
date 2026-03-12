// frontend/src/store/uiStore.js
import { create } from 'zustand';

export const useUIStore = create((set) => ({
    sidebarOpen: true,
    mobileSidebarOpen: false,
    searchOpen: false,

    toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
    setMobileSidebar: (open) => set({ mobileSidebarOpen: open }),
    setSearchOpen: (open) => set({ searchOpen: open }),
}));
