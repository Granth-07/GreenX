/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                // ── TickerClone Design Tokens ──────────────────────
                'bg-primary': '#0A0E17',
                'bg-surface': '#111827',
                'bg-elevated': '#1F2937',
                'text-primary': '#F9FAFB',
                'text-secondary': '#9CA3AF',
                'text-muted': '#6B7280',
                'accent-blue': '#3B82F6',
                'accent-teal': '#14B8A6',
                'gain-green': '#10B981',
                'loss-red': '#EF4444',
                'warn-amber': '#F59E0B',
                'border-color': '#374151',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'Cascadia Code', 'monospace'],
            },
            borderRadius: {
                'xl': '12px',
                'lg': '8px',
                'md': '6px',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'fade-in': 'fadeIn 0.2s ease-in-out',
                'slide-down': 'slideDown 0.2s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideDown: {
                    '0%': { opacity: '0', transform: 'translateY(-8px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
        },
    },
    plugins: [],
};
