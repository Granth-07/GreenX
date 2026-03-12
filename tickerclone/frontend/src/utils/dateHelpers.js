// frontend/src/utils/dateHelpers.js
import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns';

/**
 * Format ISO date string to display date (e.g., "13 Mar 2026")
 */
export function formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr;
    if (!isValid(d)) return '—';
    return format(d, 'd MMM yyyy');
}

/**
 * Format to short date (e.g., "Mar 26")
 */
export function formatShortDate(dateStr) {
    if (!dateStr) return '—';
    const d = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr;
    if (!isValid(d)) return '—';
    return format(d, 'MMM d');
}

/**
 * Format to quarter label (e.g., "Q3 FY25")
 */
export function formatQuarter(dateStr) {
    if (!dateStr) return '—';
    const d = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr;
    if (!isValid(d)) return '—';
    const month = d.getMonth() + 1;
    const year = d.getFullYear();
    const quarter = Math.ceil(month / 3);
    // Indian FY starts April → Q1 is Apr–Jun
    const fyYear = month >= 4 ? year + 1 : year;
    return `Q${quarter} FY${String(fyYear).slice(2)}`;
}

/**
 * "2 hours ago", "3 days ago", etc.
 */
export function timeAgo(dateStr) {
    if (!dateStr) return '—';
    const d = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr;
    if (!isValid(d)) return '—';
    return formatDistanceToNow(d, { addSuffix: true });
}

/**
 * Format to ISO-style string for API params
 */
export function toApiDate(date) {
    return format(date, 'yyyy-MM-dd');
}

/**
 * Get IST market open/close labels
 */
export const MARKET_HOURS = {
    open: '09:15 IST',
    close: '15:30 IST',
};
