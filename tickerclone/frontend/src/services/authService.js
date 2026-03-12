// frontend/src/services/authService.js
import api from './api.js';

export const authService = {
    register: (data) => api.post('/api/auth/register', data),
    login: (data) => api.post('/api/auth/login', data).then(res => {
        localStorage.setItem('access_token', res.access_token);
        localStorage.setItem('refresh_token', res.refresh_token);
        return res;
    }),
    logout: () => {
        const token = localStorage.getItem('refresh_token');
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        return api.post('/api/auth/logout', { refresh_token: token }).catch(() => { });
    },
    refresh: () => api.post('/api/auth/refresh', {
        refresh_token: localStorage.getItem('refresh_token'),
    }),
    isAuthenticated: () => Boolean(localStorage.getItem('access_token')),
};
