// frontend/src/components/stock_detail/PeersTable.jsx
import { useScreenerResults } from '../../hooks/useScreener.js';
import GainLossText from '../shared/GainLossText.jsx';
import PriceTag from '../shared/PriceTag.jsx';
import { TableSkeleton } from '../shared/Skeleton.jsx';
import { formatMarketCap } from '../../utils/formatters.js';

export default function PeersTable({ sector, currentSymbol }) {
    // We use screener API to fetch peers by sector
    // In demo mode, this just filters the mock stocks list
    const { data: results, isLoading } = useScreenerResults({
        filters: [{ id: 'sector', values: [sector] }],
        sortBy: 'market_cap',
        sortDir: 'desc',
        page: 1,
        limit: 6
    });

    if (isLoading) return <div className="card"><TableSkeleton rows={5} cols={5} /></div>;

    const peers = results?.data || results || [];

    return (
        <div className="card p-0 overflow-hidden">
            <div className="p-4 border-b border-border-color">
                <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">Peer Comparison</h2>
            </div>
            <div className="overflow-x-auto">
                <table className="data-table w-full">
                    <thead>
                        <tr>
                            <th className="rounded-tl-lg">Company</th>
                            <th className="text-right">Price</th>
                            <th className="text-right">1D Change</th>
                            <th className="text-right">Market Cap</th>
                            <th className="text-right rounded-tr-lg">P/E</th>
                        </tr>
                    </thead>
                    <tbody>
                        {peers.map(peer => (
                            <tr 
                                key={peer.symbol} 
                                className={`cursor-pointer transition-colors ${peer.symbol === currentSymbol ? 'bg-accent-blue/5 hover:bg-accent-blue/10 border-l-2 border-l-accent-blue' : 'hover:bg-bg-elevated'}`}
                                onClick={() => peer.symbol !== currentSymbol && (window.location.href = `/stocks/${peer.symbol}`)}
                            >
                                <td>
                                    <div className="font-semibold text-sm text-text-primary group-hover:text-accent-blue transition-colors">{peer.name}</div>
                                    <div className="text-xs text-text-muted">{peer.symbol}</div>
                                </td>
                                <td className="text-right font-price"><PriceTag value={peer.cmp} /></td>
                                <td className="text-right font-mono text-sm"><GainLossText value={peer.change_pct} /></td>
                                <td className="text-right text-text-secondary text-sm">{formatMarketCap(peer.market_cap)}</td>
                                <td className="text-right text-text-secondary text-sm">{peer.pe?.toFixed(2) || '—'}</td>
                            </tr>
                        ))}
                        {peers.length === 0 && (
                            <tr>
                                <td colSpan={5} className="text-center py-8 text-text-muted text-sm">No peers found in this sector.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <div className="p-3 border-t border-border-color text-center">
                <a href={`/screener?sector=${sector}`} className="text-xs text-accent-blue hover:text-blue-400 font-medium">
                    Compare full sector in Screener →
                </a>
            </div>
        </div>
    );
}
