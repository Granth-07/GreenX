// frontend/src/hooks/useAuth.js
import { useAuthStore } from '../store/authStore.js';
import { authService } from '../services/authService.js';
import { useNavigate } from 'react-router-dom';

export function useAuth() {
    const { user, isAuthenticated, setUser, logout: clearStore } = useAuthStore();
    const navigate = useNavigate();

    const login = async (credentials) => {
        const res = await authService.login(credentials);
        setUser(res.user);
        return res;
    };

    const logout = async () => {
        await authService.logout();
        clearStore();
        navigate('/login');
    };

    return { user, isAuthenticated, login, logout };
}
