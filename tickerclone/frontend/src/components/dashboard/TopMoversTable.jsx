// frontend/src/components/dashboard/TopMoversTable.jsx
import { useState } from 'react';
import { useMovers } from '../../hooks/useMarket.js';
import Tabs from '../shared/Tabs.jsx';
import GainLossText from '../shared/GainLossText.jsx';
import PriceTag from '../shared/PriceTag.jsx';
import { TableSkeleton } from '../shared/Skeleton.jsx';

export default function TopMoversTable({ exchange = 'NSE' }) {
    const [activeTab, setActiveTab] = useState('top_gainers');
    const { data: movers, isLoading } = useMovers(activeTab, exchange);

    const tabs = [
        { id: 'top_gainers', label: 'Top Gainers' },
        { id: 'top_losers', label: 'Top Losers' },
        { id: 'most_active', label: 'Most Active' }
    ];

    return (
        <div className="card p-0 overflow-hidden flex flex-col h-full">
            <div className="pt-2 px-2">
                <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
            </div>
            
            <div className="overflow-x-auto flex-1 p-2">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th className="rounded-tl-lg">Company</th>
                            <th className="text-right">CMP</th>
                            <th className="text-right rounded-tr-lg">Change %</th>
                        </tr>
                    </thead>
                    {isLoading ? (
                        <TableSkeleton rows={5} cols={3} />
                    ) : (
                        <tbody>
                            {(movers || []).slice(0, 5).map(stock => (
                                <tr 
                                    key={stock.symbol} 
                                    className="cursor-pointer group"
                                    onClick={() => window.location.href = `/stocks/${stock.symbol}`}
                                >
                                    <td>
                                        <div className="font-semibold text-text-primary text-sm group-hover:text-accent-blue transition-colors">
                                            {stock.symbol}
                                        </div>
                                    </td>
                                    <td className="text-right"><PriceTag value={stock.cmp} /></td>
                                    <td className="text-right"><GainLossText value={stock.change_pct} /></td>
                                </tr>
                            ))}
                            {(!movers || movers.length === 0) && (
                                <tr>
                                    <td colSpan={3} className="text-center py-8 text-text-muted text-sm">
                                        No data available for {activeTab.replace('_', ' ')}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    )}
                </table>
            </div>
            <div className="p-3 border-t border-border-color mt-auto">
                <button className="text-xs text-accent-blue hover:text-blue-400 font-medium w-full text-center">
                    View All {tabs.find(t => t.id === activeTab)?.label} →
                </button>
            </div>
        </div>
    );
}
