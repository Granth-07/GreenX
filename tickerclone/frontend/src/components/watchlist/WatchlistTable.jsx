// frontend/src/components/watchlist/WatchlistTable.jsx
import GainLossText from '../shared/GainLossText.jsx';
import PriceTag from '../shared/PriceTag.jsx';
import EmptyState from '../shared/EmptyState.jsx';
import { TableSkeleton } from '../shared/Skeleton.jsx';
import { Trash2, TrendingUp, TrendingDown, Star } from 'lucide-react';

export default function WatchlistTable({ stocks, loading, onRemove }) {
    if (loading) return <div className="card mt-6"><TableSkeleton rows={8} cols={6} /></div>;

    if (!stocks || stocks.length === 0) {
        return (
            <div className="card mt-6 p-0">
                <EmptyState 
                    title="Watchlist is empty"
                    description="Search for stocks or mutual funds to add them to this list."
                    icon={Star}
                />
            </div>
        );
    }

    return (
        <div className="card p-0 mt-6 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <table className="data-table w-full">
                    <thead>
                        <tr>
                            <th className="rounded-tl-lg">Symbol</th>
                            <th className="text-right">Price</th>
                            <th className="text-right">Change</th>
                            <th className="text-right">Volume</th>
                            <th className="text-right hidden md:table-cell">52W Range</th>
                            <th className="text-right rounded-tr-lg w-16"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {stocks.map(stock => {
                            const rangePct = stock.low_52w && stock.high_52w 
                                ? ((stock.cmp - stock.low_52w) / (stock.high_52w - stock.low_52w)) * 100 
                                : null;
                                
                            return (
                                <tr 
                                    key={stock.symbol} 
                                    className="cursor-pointer hover:bg-bg-elevated transition-colors group"
                                    onClick={(e) => {
                                        // Prevents navigation if clicking the remove button
                                        if (!e.target.closest('button')) {
                                            window.location.href = `/stocks/${stock.symbol}`;
                                        }
                                    }}
                                >
                                    <td>
                                        <div className="font-semibold text-sm text-text-primary group-hover:text-accent-blue transition-colors">
                                            {stock.symbol}
                                        </div>
                                        <div className="text-xs text-text-muted truncate max-w-[150px]">{stock.name}</div>
                                    </td>
                                    <td className="text-right">
                                        <PriceTag value={stock.cmp} className="font-medium" />
                                    </td>
                                    <td className="text-right">
                                        <GainLossText value={stock.change_pct} className="font-mono text-sm font-medium" />
                                        <div className={`text-[10px] ${stock.change >= 0 ? 'text-gain-green' : 'text-loss-red'}`}>
                                            {stock.change >= 0 ? '+' : ''}{stock.change?.toFixed(2)}
                                        </div>
                                    </td>
                                    <td className="text-right text-sm font-price text-text-secondary">
                                        {(stock.volume / 100000).toFixed(1)}L
                                    </td>
                                    <td className="text-right w-32 hidden md:table-cell">
                                        <div className="flex flex-col items-center justify-center">
                                            <div className="w-full h-1 bg-bg-surface rounded-full overflow-hidden relative border border-border-color">
                                                {rangePct !== null && (
                                                    <div 
                                                        className="absolute top-0 bottom-0 w-1.5 rounded-full bg-accent-blue"
                                                        style={{ left: `${Math.max(0, Math.min(100, rangePct))}%`, marginLeft: '-3px' }}
                                                    />
                                                )}
                                            </div>
                                            <div className="w-full flex justify-between text-[9px] text-text-muted mt-1 font-mono">
                                                <span>{stock.low_52w?.toFixed(0) || '—'}</span>
                                                <span>{stock.high_52w?.toFixed(0) || '—'}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="text-right">
                                        <button 
                                            onClick={() => onRemove(stock.symbol)}
                                            className="text-text-muted hover:text-loss-red p-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-all focus:outline-none"
                                            title="Remove from watchlist"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
