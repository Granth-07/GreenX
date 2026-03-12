// frontend/src/components/stock_detail/StockHeader.jsx
import { Star, Share2, AlertCircle } from 'lucide-react';
import Badge from '../shared/Badge.jsx';
import GainLossText from '../shared/GainLossText.jsx';
import PriceTag from '../shared/PriceTag.jsx';

export default function StockHeader({ stock }) {
    if (!stock) return null;

    const isPositive = stock.change_pct >= 0;

    return (
        <div className="card p-6 bg-bg-surface border-border-color flex flex-col md:flex-row md:items-start justify-between gap-6">
            {/* Left side: Info */}
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-bold text-text-primary tracking-tight">{stock.name}</h1>
                    <span className="text-sm font-semibold text-text-secondary bg-bg-elevated px-2 py-0.5 rounded border border-border-color">{stock.symbol}</span>
                    <Badge color="blue">{stock.sector}</Badge>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted mt-4">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-semibold tracking-wider">Exchange</span>
                        <span className="text-text-primary font-medium">{stock.exchange}</span>
                    </div>
                    <div className="w-px h-8 bg-border-color" />
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-semibold tracking-wider">Market Cap</span>
                        <span className="text-text-primary font-medium">{stock.market_cap >= 20000 ? 'Large Cap' : stock.market_cap >= 5000 ? 'Mid Cap' : 'Small Cap'}</span>
                    </div>
                    <div className="w-px h-8 bg-border-color" />
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-semibold tracking-wider">PE Ratio</span>
                        <span className="text-text-primary font-medium">{stock.pe?.toFixed(2) || '—'}</span>
                    </div>
                </div>
            </div>

            {/* Right side: Price & Actions */}
            <div className="flex flex-col md:items-end">
                <div className="flex items-center justify-between md:justify-end w-full gap-4 mb-3">
                    <div className="flex items-center gap-2">
                        <button className="btn-icon" title="Add to Watchlist">
                            <Star size={18} />
                        </button>
                        <button className="btn-icon" title="Share">
                            <Share2 size={18} />
                        </button>
                    </div>
                    <div className="hidden md:flex gap-2">
                        <button className="btn-danger h-9 px-6 text-sm">Sell</button>
                        <button className="btn-primary h-9 px-6 text-sm">Buy</button>
                    </div>
                </div>

                <div className="flex flex-col items-start md:items-end">
                    <div className="flex items-baseline gap-3">
                        <span className="text-3xl font-price font-bold text-text-primary">
                            <PriceTag value={stock.cmp} showSymbol={false} />
                        </span>
                        <span className="text-[10px] text-text-muted font-medium mb-1 relative group cursor-help">
                            {stock.exchange}
                            <AlertCircle size={10} className="inline ml-1 mb-0.5 opacity-50" />
                            <div className="absolute top-full right-0 mt-1 w-48 p-2 bg-bg-elevated border border-border-color rounded shadow-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                Prices are delayed by 15 mins.
                            </div>
                        </span>
                    </div>
                    <div className="flexItems-center space-x-2 mt-1">
                        <span className="text-sm font-price text-text-secondary">
                            {isPositive ? '+' : ''}{stock.change.toFixed(2)}
                        </span>
                        <GainLossText 
                            value={stock.change_pct} 
                            className="font-semibold text-sm" 
                            showArrow={true}
                        />
                        <span className="text-xs text-text-muted ml-1">1D</span>
                    </div>
                </div>

                <div className="flex md:hidden gap-3 mt-6 w-full">
                    <button className="btn-danger h-10 flex-1">Sell</button>
                    <button className="btn-primary h-10 flex-1">Buy</button>
                </div>
            </div>
        </div>
    );
}
