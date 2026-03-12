// frontend/src/components/dashboard/IndexCard.jsx
import { getChangeClass, getChangeArrow } from '../../utils/formatters.js';

export default function IndexCard({ index, loading }) {
    if (loading) return <div className="card skeleton h-24" />;

    const cls = getChangeClass(index.change_pct);
    const arrow = getChangeArrow(index.change_pct);
    const sign = index.change_pct >= 0 ? '+' : '';

    return (
        <div className="card p-3">
            <p className="text-xs uppercase tracking-wider text-text-secondary font-semibold">{index.name}</p>
            <p className="text-xl font-price text-text-primary mt-1">
                {index.value?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <div className={`text-sm mt-0.5 font-mono ${cls} flex items-center justify-between`}>
                <span>{arrow} {Math.abs(index.change).toFixed(2)} ({sign}{index.change_pct.toFixed(2)}%)</span>
            </div>
        </div>
    );
}
