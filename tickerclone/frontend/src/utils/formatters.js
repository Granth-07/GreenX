// frontend/src/utils/formatters.js
// Number and string formatting utilities for TickerClone

/**
 * Format currency in Indian Rupee format
 * @param {number} value
 * @param {boolean} compact - Use compact notation (e.g., ₹2.5K)
 */
export function formatCurrency(value, compact = false) {
    if (value === null || value === undefined) return '—';
    if (compact) return formatCompact(value, '₹');
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
}

/**
 * Format a plain number in Indian number system (lakhs, crores)
 */
export function formatNumber(value, decimals = 2) {
    if (value === null || value === undefined) return '—';
    return new Intl.NumberFormat('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    }).format(value);
}

/**
 * Format compact large numbers with suffix (₹2.5K, ₹1.2L, ₹3.4Cr)
 */
export function formatCompact(value, prefix = '') {
    if (value === null || value === undefined) return '—';
    const abs = Math.abs(value);
    const sign = value < 0 ? '-' : '';
    if (abs >= 1e7) return `${sign}${prefix}${(abs / 1e7).toFixed(2)}Cr`;
    if (abs >= 1e5) return `${sign}${prefix}${(abs / 1e5).toFixed(2)}L`;
    if (abs >= 1e3) return `${sign}${prefix}${(abs / 1e3).toFixed(2)}K`;
    return `${sign}${prefix}${abs.toFixed(2)}`;
}

/**
 * Format market cap (always in Cr)
 */
export function formatMarketCap(value) {
    if (value === null || value === undefined) return '—';
    const cr = value / 1e7;
    if (cr >= 1e5) return `₹${(cr / 1e5).toFixed(2)}L Cr`;
    if (cr >= 1e3) return `₹${(cr / 1e3).toFixed(2)}K Cr`;
    return `₹${cr.toFixed(2)} Cr`;
}

/**
 * Format percentage change with sign
 */
export function formatPercent(value, decimals = 2) {
    if (value === null || value === undefined) return '—';
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(decimals)}%`;
}

/**
 * Format a stock price (mono font, 2 decimals)
 */
export function formatPrice(value) {
    if (value === null || value === undefined) return '—';
    return `₹${formatNumber(value, 2)}`;
}

/**
 * Format volume
 */
export function formatVolume(value) {
    if (value === null || value === undefined) return '—';
    return formatCompact(value);
}

/**
 * Abbreviate stock name for table display
 */
export function abbreviateName(name, maxLen = 24) {
    if (!name) return '';
    return name.length > maxLen ? name.slice(0, maxLen - 1) + '…' : name;
}

/**
 * Get CSS class for positive/negative values
 */
export function getChangeClass(value) {
    if (value > 0) return 'price-up';
    if (value < 0) return 'price-down';
    return 'price-neutral';
}

/**
 * Get arrow indicator for change
 */
export function getChangeArrow(value) {
    if (value > 0) return '▲';
    if (value < 0) return '▼';
    return '—';
}
