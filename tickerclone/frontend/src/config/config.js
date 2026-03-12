// frontend/src/config/config.js
// Central configuration — reads from Vite env vars.

const config = {
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
    isDemoMode: import.meta.env.VITE_DEMO_MODE === 'true',
    isDev: import.meta.env.DEV,
    isProd: import.meta.env.PROD,

    // Pagination defaults
    defaultPageSize: 50,
    maxPageSize: 200,

    // Cache TTL (ms)
    cacheTtl: {
        prices: 60_000,        // 1 min
        fundamentals: 3_600_000, // 1 hour
        screening: 30_000,     // 30 sec
        mf: 3_600_000,         // 1 hour
    },

    // Feature flags
    features: {
        compare: true,
        exportCsv: true,
        darkMode: true,         // always dark
    },
};

export default config;
