// frontend/src/components/portfolio/HoldingsTable.jsx
import GainLossText from '../shared/GainLossText.jsx';
import PriceTag from '../shared/PriceTag.jsx';
import EmptyState from '../shared/EmptyState.jsx';
import { TableSkeleton } from '../shared/Skeleton.jsx';
import { PieChart as PieChartIcon } from 'lucide-react';

export default function HoldingsTable({ holdings, loading, type = 'stock' }) {
    if (loading) return <div className="card"><TableSkeleton rows={5} cols={6} /></div>;

    if (!holdings || holdings.length === 0) {
        return (
            <div className="card p-0">
                <EmptyState 
                    title={`No ${type} holdings`}
                    description="You don't have any investments in this category yet."
                    icon={PieChartIcon}
                />
            </div>
        );
    }

    return (
        <div className="card p-0 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <table className="data-table w-full">
                    <thead>
                        <tr>
                            <th className="rounded-tl-lg">Instrument</th>
                            <th className="text-right">Qty</th>
                            <th className="text-right">Avg. Cost</th>
                            <th className="text-right">LTP</th>
                            <th className="text-right">Current Value</th>
                            <th className="text-right rounded-tr-lg">Total P&L</th>
                        </tr>
                    </thead>
                    <tbody>
                        {holdings.map((h, i) => (
                            <tr 
                                key={i} 
                                className="cursor-pointer hover:bg-bg-elevated transition-colors group"
                                onClick={() => window.location.href = type === 'stock' ? `/stocks/${h.symbol}` : `/mf/${h.id || h.symbol}`}
                            >
                                <td>
                                    <div className="font-semibold text-sm text-text-primary group-hover:text-accent-blue transition-colors">{h.symbol}</div>
                                    <div className="text-xs text-text-muted truncate max-w-[150px]">{h.name || (type === 'mf' ? 'Mutual Fund' : 'Equity')}</div>
                                </td>
                                <td className="text-right font-price text-sm">{h.quantity}</td>
                                <td className="text-right font-price text-sm"><PriceTag value={h.avg_price} showSymbol={false} /></td>
                                <td className="text-right">
                                    <div className="font-price font-medium text-sm"><PriceTag value={h.cmp} showSymbol={false} /></div>
                                    <GainLossText value={h.day_change_pct} className="text-[10px]" />
                                </td>
                                <td className="text-right">
                                    <div className="font-price font-semibold text-sm"><PriceTag value={h.current_value} /></div>
                                    <div className="text-[10px] text-text-muted">Inv: {h.invested_value?.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
                                </td>
                                <td className="text-right">
                                    <div className={`font-price font-medium text-sm ${h.pl >= 0 ? 'text-gain-green' : 'text-loss-red'}`}>
                                        {h.pl >= 0 ? '+' : ''}{h.pl?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </div>
                                    <GainLossText value={h.pl_pct} className="text-[10px] font-semibold" />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
