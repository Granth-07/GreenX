// frontend/src/components/shared/SearchDropdown.jsx
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, TrendingUp, TrendingDown, BookOpen } from 'lucide-react';

export default function SearchDropdown({ results, loading, visible, onClose }) {
    const ref = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                onClose();
            }
        };
        if (visible) document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [visible, onClose]);

    if (!visible) return null;

    const stocks = results?.filter(r => r.type === 'stock') || [];
    const mfs = results?.filter(r => r.type === 'mf') || [];

    return (
        <div ref={ref} className="absolute top-full left-0 right-0 mt-2 bg-bg-elevated border border-border-color rounded-xl shadow-2xl overflow-hidden z-[100] max-h-[80vh] flex flex-col">
            {loading ? (
                <div className="p-4 flex items-center justify-center space-x-2 text-text-muted text-sm">
                    <Search className="animate-pulse" size={16} />
                    <span>Searching markets...</span>
                </div>
            ) : results?.length === 0 ? (
                <div className="p-6 text-center text-text-muted text-sm">
                    No results found for your query.
                </div>
            ) : (
                <div className="overflow-y-auto w-full">
                    {stocks.length > 0 && (
                        <div className="py-2">
                            <div className="px-4 py-1 text-xs font-semibold uppercase tracking-wider text-text-secondary bg-bg-surface/50">Stocks</div>
                            {stocks.map(s => (
                                <button
                                    key={`search-${s.symbol}`}
                                    onClick={() => {
                                        navigate(`/stocks/${s.symbol}`);
                                        onClose();
                                    }}
                                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-bg-surface transition-colors border-b border-border-color/50 last:border-0"
                                >
                                    <div className="flex flex-col items-start min-w-0">
                                        <span className="font-semibold text-text-primary text-sm truncate w-full pt-0.5 max-w-[200px] text-left">{s.symbol}</span>
                                        <span className="text-xs text-text-muted truncate w-full mt-0.5 text-left">{s.name}</span>
                                    </div>
                                    <div className="flex flex-col items-end shrink-0 pl-3">
                                        <span className="font-price text-sm text-text-primary">₹{s.cmp}</span>
                                        <div className="flex items-center text-xs mt-0.5 space-x-1">
                                            {s.change_pct >= 0 ? <TrendingUp size={12} className="text-gain-green" /> : <TrendingDown size={12} className="text-loss-red" />}
                                            <span className={`font-mono ${s.change_pct >= 0 ? 'text-gain-green' : 'text-loss-red'}`}>
                                                {s.change_pct >= 0 ? '+' : ''}{s.change_pct}%
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}

                    {mfs.length > 0 && (
                        <div className="py-2 border-t border-border-color">
                            <div className="px-4 py-1 text-xs font-semibold uppercase tracking-wider text-text-secondary bg-bg-surface/50">Mutual Funds</div>
                            {mfs.map(mf => (
                                <button
                                    key={`search-mf-${mf.id}`}
                                    onClick={() => {
                                        navigate(`/mf/${mf.id}`);
                                        onClose();
                                    }}
                                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-bg-surface transition-colors border-b border-border-color/50 last:border-0"
                                >
                                    <div className="flex flex-col items-start min-w-0">
                                        <span className="font-semibold text-text-primary text-sm truncate w-full pt-0.5 max-w-[200px] text-left">{mf.name}</span>
                                        <div className="flex items-center space-x-2 mt-0.5">
                                            <span className="text-xs text-text-muted uppercase px-1.5 py-0.5 bg-bg-surface rounded">{mf.amc}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center shrink-0 pl-3">
                                        <BookOpen size={16} className="text-text-muted" />
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}
            
            <div className="bg-bg-surface px-4 py-2 border-t border-border-color text-xs text-text-muted text-center italic">
                Press Esc to close
            </div>
        </div>
    );
}
