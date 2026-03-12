// frontend/src/services/api.js
// Base Axios instance with interceptors

import axios from 'axios';
import config from '../config/config.js';

const api = axios.create({
    baseURL: config.apiBaseUrl,
    timeout: 15_000,
    headers: { 'Content-Type': 'application/json' },
});

// ── Request interceptor — attach JWT ──────────────────────
api.interceptors.request.use((cfg) => {
    const token = localStorage.getItem('access_token');
    if (token) cfg.headers.Authorization = `Bearer ${token}`;
    return cfg;
});

// ── Response interceptor — unwrap standard envelope ───────
api.interceptors.response.use(
    (response) => {
        const { data } = response;
        if (data && 'success' in data) {
            if (!data.success) throw new Error(data.error || 'API error');
            return data.data;
        }
        return data;
    },
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            window.location.href = '/login';
        }
        const message = error.response?.data?.error || error.message || 'Unknown error';
        return Promise.reject(new Error(message));
    }
);

export default api;
