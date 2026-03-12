// frontend/src/components/stock_detail/FundamentalsWidget.jsx
import { formatCompact } from '../../utils/formatters.js';

export default function FundamentalsWidget({ stock }) {
    if (!stock) return <div className="card skeleton h-64" />;

    const dataPoints = [
        { label: 'Market Cap', value: `₹${formatCompact(stock.market_cap)}`, suffix: 'Cr' },
        { label: 'P/E Ratio', value: stock.pe?.toFixed(2) },
        { label: 'P/B Ratio', value: stock.pb?.toFixed(2) },
        { label: 'Div Yield', value: stock.dividend_yield?.toFixed(2), suffix: '%' },
        { label: 'ROCE', value: stock.roce?.toFixed(2), suffix: '%' },
        { label: 'ROE', value: stock.roe?.toFixed(2), suffix: '%' },
        { label: 'Debt to Equity', value: stock.debt_to_equity?.toFixed(2) },
        { label: 'Face Value', value: '₹10.00' }, // Hardcoded mock
        { label: 'Book Value', value: '₹450.20' }, // Hardcoded mock
    ];

    return (
        <div className="card h-full">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Key Fundamentals</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-6">
                {/* 52W High/Low Range Indicator */}
                <div className="col-span-2 lg:col-span-3 mb-2">
                    <div className="flex justify-between text-xs text-text-muted mb-1 font-medium">
                        <span>52W Low: ₹{stock.low_52w?.toFixed(1) || '—'}</span>
                        <span>52W High: ₹{stock.high_52w?.toFixed(1) || '—'}</span>
                    </div>
                    <div className="h-1.5 w-full bg-bg-elevated rounded-full relative overflow-hidden">
                        {stock.low_52w && stock.high_52w && stock.cmp && (
                            <div 
                                className="absolute top-0 bottom-0 w-2 bg-accent-blue rounded-full -ml-1" 
                                style={{ 
                                    left: `${Math.max(0, Math.min(100, ((stock.cmp - stock.low_52w) / (stock.high_52w - stock.low_52w)) * 100))}%` 
                                }}
                            />
                        )}
                    </div>
                </div>

                {dataPoints.map((dp, i) => (
                    <div key={i} className="flex flex-col border-b border-border-color/50 pb-2 last:border-0">
                        <span className="text-xs text-text-muted mb-0.5">{dp.label}</span>
                        <span className="text-sm font-semibold text-text-primary">
                            {dp.value || '—'}<span className="text-xs text-text-secondary font-normal ml-0.5">{dp.suffix}</span>
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
