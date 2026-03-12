// frontend/src/components/charts/PerformanceLine.jsx
import { getChangeClass } from '../../utils/formatters.js';

export default function PerformanceLine({ label, labelValue, changePct }) {
    // Determine the width based on max bounds (visual mock)
    // A simplified visual line mapping -100% to +100% locally
    const isPos = changePct >= 0;
    const absPct = Math.min(Math.abs(changePct), 100);
    const cls = getChangeClass(changePct);
    
    return (
        <div className="flex items-center gap-3 w-full group py-1.5">
            <span className="text-sm font-medium text-text-secondary w-16 shrink-0">{label}</span>
            <div className="flex-1 h-1.5 bg-bg-elevated rounded-full relative overflow-hidden flex">
                <div className="w-1/2 flex justify-end">
                    {!isPos && (
                        <div 
                            className="h-full bg-loss-red rounded-l-full" 
                            style={{ width: `${absPct}%` }}
                        />
                    )}
                </div>
                <div className="w-1/2 flex justify-start">
                    {isPos && (
                        <div 
                            className="h-full bg-gain-green rounded-r-full" 
                            style={{ width: `${absPct}%` }}
                        />
                    )}
                </div>
                {/* Center marker */}
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-bg-surface z-10" />
            </div>
            <div className="w-20 shrink-0 text-right">
                <span className={`font-mono text-sm ${cls}`}>
                    {isPos ? '+' : ''}{changePct.toFixed(2)}%
                </span>
                {labelValue && (
                    <span className="text-xs text-text-muted ml-2">{labelValue}</span>
                )}
            </div>
        </div>
    );
}
