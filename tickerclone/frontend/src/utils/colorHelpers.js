// frontend/src/utils/colorHelpers.js
// Color utility functions for dynamic chart/heatmap coloring

import { theme } from '../styles/theme.js';

/**
 * Get color for a percentage change value
 * @param {number} pct
 * @returns {string} CSS color string
 */
export function getChangeColor(pct) {
    if (pct > 0) return theme.gainGreen;
    if (pct < 0) return theme.lossRed;
    return theme.textMuted;
}

/**
 * Get Tailwind class for percentage change
 */
export function getChangeTailwind(pct) {
    if (pct > 0) return 'text-gain-green';
    if (pct < 0) return 'text-loss-red';
    return 'text-text-muted';
}

/**
 * Heatmap color interpolation for sector performance
 * Returns background and text colors
 */
export function getHeatmapColor(pct) {
    const clamp = Math.max(-5, Math.min(5, pct));
    if (clamp > 0) {
        const intensity = Math.round((clamp / 5) * 255);
        return `rgba(16, 185, 129, ${intensity / 400 + 0.1})`;
    } else if (clamp < 0) {
        const intensity = Math.round((Math.abs(clamp) / 5) * 255);
        return `rgba(239, 68, 68, ${intensity / 400 + 0.1})`;
    }
    return 'rgba(55, 65, 81, 0.4)';
}

/**
 * Get MMI zone color
 */
export function getMMIColor(score) {
    if (score < 25) return theme.lossRed;
    if (score < 45) return theme.warnAmber;
    if (score < 55) return theme.textSecondary;
    if (score < 75) return theme.accentTeal;
    return theme.gainGreen;
}

/**
 * Get MMI zone label
 */
export function getMMIZone(score) {
    if (score < 25) return 'Extreme Fear';
    if (score < 45) return 'Fear';
    if (score < 55) return 'Neutral';
    if (score < 75) return 'Greed';
    return 'Extreme Greed';
}

/**
 * Severity color for red flags
 */
export function getSeverityColor(severity) {
    switch (severity) {
        case 'high': return theme.lossRed;
        case 'medium': return theme.warnAmber;
        case 'low': return theme.textSecondary;
        default: return theme.textMuted;
    }
}

/**
 * Portfolio score color
 */
export function getScoreColor(score) {
    if (score >= 75) return theme.gainGreen;
    if (score >= 50) return theme.warnAmber;
    return theme.lossRed;
}

// A palette for pie/donut charts (sectors, allocation)
export const PIE_COLORS = [
    '#3B82F6', '#14B8A6', '#10B981', '#F59E0B', '#8B5CF6',
    '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1',
];
