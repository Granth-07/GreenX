// frontend/src/components/screener/ScreenerTableRow.jsx
import { formatPrice, formatPercent, formatMarketCap } from '../../utils/formatters.js';

export default function ScreenerTableRow({ stock, visibleColumns }) {
    if (!stock) return null;

    const nav = () => window.location.href = `/stocks/${stock.symbol}`;

    const renderCell = (key) => {
        switch (key) {
            case 'name':
                return (
                    <td key={key} onClick={nav} className="cursor-pointer max-w-[200px]">
                        <p className="font-semibold text-text-primary hover:text-accent-blue transition-colors truncate">{stock.symbol}</p>
                        <p className="text-xs text-text-muted truncate">{stock.name}</p>
                    </td>
                );
            case 'cmp':
                return <td key={key} className="font-price font-medium">{formatPrice(stock.cmp)}</td>;
            case 'change_pct':
                return (
                    <td key={key} className={`font-mono ${stock.change_pct >= 0 ? 'text-gain-green' : 'text-loss-red'}`}>
                        {formatPercent(stock.change_pct)}
                    </td>
                );
            case 'market_cap':
                return <td key={key} className="text-text-secondary font-price">{formatMarketCap(stock.market_cap)}</td>;
            case 'pe':
            case 'pb':
            case 'roce':
            case 'roe':
            case 'dividend_yield':
                return <td key={key} className="font-price font-medium text-text-secondary">{stock[key]?.toFixed(2) ?? '—'}{key.match(/roce|roe|yield/) ? '%' : ''}</td>;
            case 'revenue_growth':
            case 'pat_growth':
                return (
                    <td key={key} className={`font-price ${stock[key] > 0 ? 'text-gain-green' : stock[key] < 0 ? 'text-loss-red' : 'text-text-secondary'}`}>
                        {stock[key]?.toFixed(2) ?? '—'}%
                    </td>
                );
            default:
                return <td key={key}>{stock[key] ?? '—'}</td>;
        }
    };

    return (
        <tr className="hover:bg-bg-elevated transition-colors">
            {visibleColumns.map(renderCell)}
        </tr>
    );
}
