// frontend/src/styles/theme.js
// All design tokens for TickerClone.
// Import and use these ONLY — never hardcode colors in JSX.

export const theme = {
    // ── Backgrounds ─────────────────────────────────────────
    bgPrimary: '#0A0E17',   // main page background
    bgSurface: '#111827',   // cards, panels, sidebars
    bgElevated: '#1F2937',   // modals, dropdowns, tooltips

    // ── Text ────────────────────────────────────────────────
    textPrimary: '#F9FAFB',
    textSecondary: '#9CA3AF',
    textMuted: '#6B7280',

    // ── Accents ─────────────────────────────────────────────
    accentBlue: '#3B82F6',   // primary buttons, active states
    accentTeal: '#14B8A6',   // tags, secondary highlights

    // ── Semantic ────────────────────────────────────────────
    gainGreen: '#10B981',   // profit, price up
    lossRed: '#EF4444',   // loss, price down
    warnAmber: '#F59E0B',   // warnings, caution, red flags

    // ── Border ──────────────────────────────────────────────
    border: '#374151',

    // ── Typography ──────────────────────────────────────────
    fontSans: 'Inter, system-ui, sans-serif',
    fontMono: 'JetBrains Mono, Cascadia Code, monospace',
};

// Convenience helpers for Recharts / chart libs (accept string colors)
export const chartColors = {
    gain: theme.gainGreen,
    loss: theme.lossRed,
    accent: theme.accentBlue,
    teal: theme.accentTeal,
    grid: '#374151',
    axis: theme.textMuted,
    tooltip: theme.bgElevated,
    volume: `${theme.accentBlue}80`,  // 50% opacity
};

export default theme;
