// frontend/src/components/charts/PriceChartToolbar.jsx
import { clsx } from 'clsx';
import { Maximize2 } from 'lucide-react';

export default function PriceChartToolbar({ timeRange, onChange, onFullscreen }) {
    const ranges = [
        { id: '1D', label: '1D' },
        { id: '1W', label: '1W' },
        { id: '1M', label: '1M' },
        { id: '3M', label: '3M' },
        { id: '6M', label: '6M' },
        { id: '1Y', label: '1Y' },
        { id: '5Y', label: '5Y' },
        { id: 'MAX', label: 'All' },
    ];

    return (
        <div className="flex items-center justify-between border-b border-border-color py-2 px-4 bg-bg-surface shrink-0">
            <div className="flex space-x-1 overflow-x-auto no-scrollbar">
                {ranges.map(range => (
                    <button
                        key={range.id}
                        onClick={() => onChange(range.id)}
                        className={clsx(
                            'px-2.5 py-1 rounded text-[11px] font-semibold transition-colors whitespace-nowrap',
                            timeRange === range.id
                                ? 'bg-accent-blue/10 text-accent-blue'
                                : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                        )}
                    >
                        {range.label}
                    </button>
                ))}
            </div>
            
            <button 
                className="btn-icon p-1 hidden sm:flex"
                onClick={onFullscreen}
                title="Fullscreen Chart"
            >
                <Maximize2 size={14} />
            </button>
        </div>
    );
}
