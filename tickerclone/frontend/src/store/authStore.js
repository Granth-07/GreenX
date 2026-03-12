// frontend/src/store/authStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            setUser: (user) => set({ user, isAuthenticated: Boolean(user) }),
            logout: () => set({ user: null, isAuthenticated: false }),
        }),
        { name: 'auth' }
    )
);
