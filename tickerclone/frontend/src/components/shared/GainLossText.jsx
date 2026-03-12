// frontend/src/components/shared/GainLossText.jsx
import { getChangeClass, getChangeArrow } from '../../utils/formatters.js';

export default function GainLossText({ value, suffix = '%', decimals = 2, showArrow = true, className = '' }) {
    if (value === null || value === undefined) return <span className="font-mono text-text-muted">—</span>;
    const cls = getChangeClass(value);
    const arrow = showArrow ? getChangeArrow(value) + ' ' : '';
    const sign = value > 0 ? '+' : '';
    return (
        <span className={`${cls} ${className}`}>
            {arrow}{sign}{Math.abs(value).toFixed(decimals)}{suffix}
        </span>
    );
}
