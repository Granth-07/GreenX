// frontend/src/components/mutual_fund/MFHeader.jsx
import { Star, Share2 } from 'lucide-react';
import Badge from '../shared/Badge.jsx';
import GainLossText from '../shared/GainLossText.jsx';
import PriceTag from '../shared/PriceTag.jsx';

export default function MFHeader({ fund }) {
    if (!fund) return null;

    const riskColor = fund.risk === 'Very High' ? 'red' :
                      fund.risk === 'High' ? 'amber' :
                      fund.risk === 'Moderate' ? 'blue' : 'green';

    return (
        <div className="card p-6 bg-bg-surface border-border-color flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
                <div className="flex items-start gap-4 mb-2">
                    <div className="w-12 h-12 bg-bg-elevated rounded-lg flex items-center justify-center shrink-0 border border-border-color overflow-hidden">
                        {/* Placeholder for AMC Logo */}
                        <span className="font-bold text-text-muted text-xl">{fund.amc?.charAt(0) || 'M'}</span>
                    </div>
                    <div>
                        <h1 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight leading-tight mb-2">{fund.name}</h1>
                        <div className="flex flex-wrap gap-2">
                            <Badge color="gray">{fund.category}</Badge>
                            <Badge color={riskColor}>{fund.risk} Risk</Badge>
                            <Badge color="teal">★ {fund.rating}</Badge>
                        </div>
                    </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-6 text-sm text-text-muted mt-6">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-semibold tracking-wider">AUM</span>
                        <span className="text-text-primary font-medium">₹{fund.aum?.toLocaleString('en-IN')} Cr</span>
                    </div>
                    <div className="w-px h-8 bg-border-color" />
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-semibold tracking-wider">Expense Ratio</span>
                        <span className="text-text-primary font-medium">{fund.expense_ratio}%</span>
                    </div>
                    <div className="w-px h-8 bg-border-color" />
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-semibold tracking-wider">Min SIP</span>
                        <span className="text-text-primary font-medium">₹{fund.min_sip}</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:items-end shrink-0">
                <div className="flex items-center justify-between md:justify-end w-full gap-4 mb-4">
                    <div className="flex items-center gap-2">
                        <button className="btn-icon" title="Add to Watchlist">
                            <Star size={18} />
                        </button>
                        <button className="btn-icon" title="Share">
                            <Share2 size={18} />
                        </button>
                    </div>
                    <div className="hidden md:flex gap-2">
                        <button className="btn-secondary h-9 px-6 text-sm">One-Time</button>
                        <button className="btn-primary h-9 px-6 text-sm">Start SIP</button>
                    </div>
                </div>

                <div className="flex flex-col items-start md:items-end bg-bg-elevated px-4 py-3 rounded-xl border border-border-color/50 min-w-[200px]">
                    <span className="text-[10px] uppercase font-semibold tracking-wider text-text-muted mb-1">Current NAV</span>
                    <div className="flex items-baseline gap-3">
                        <span className="text-3xl font-price font-bold text-text-primary">
                            <PriceTag value={fund.nav} showSymbol={true} />
                        </span>
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                        <GainLossText 
                            value={fund.day_change_pct} 
                            className="font-semibold text-sm" 
                            showArrow={true}
                        />
                        <span className="text-xs text-text-muted ml-1">1D</span>
                    </div>
                </div>

                <div className="flex md:hidden gap-3 mt-6 w-full">
                    <button className="btn-secondary h-10 flex-1">One-Time</button>
                    <button className="btn-primary h-10 flex-1">Start SIP</button>
                </div>
            </div>
        </div>
    );
}
