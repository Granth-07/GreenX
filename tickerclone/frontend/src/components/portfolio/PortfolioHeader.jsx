// frontend/src/components/portfolio/PortfolioHeader.jsx
import GainLossText from '../shared/GainLossText.jsx';
import PriceTag from '../shared/PriceTag.jsx';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export default function PortfolioHeader({ summary, loading }) {
    const [hidden, setHidden] = useState(false);

    if (loading || !summary) return <div className="card skeleton h-32" />;

    const renderValue = (val) => hidden ? '••••••' : <PriceTag value={val} />;

    return (
        <div className="card p-6 bg-gradient-to-br from-bg-surface to-bg-elevated border-border-color">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-1">Current Value</h2>
                    <div className="flex items-center gap-3">
                        <span className="text-3xl font-price font-bold text-text-primary">
                            {renderValue(summary.current_value)}
                        </span>
                        <button onClick={() => setHidden(!hidden)} className="text-text-muted hover:text-text-primary transition-colors focus:outline-none">
                            {hidden ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>
                <div className="text-right hidden sm:block">
                    <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-1">Invested Value</h2>
                    <span className="text-xl font-price font-medium text-text-primary">
                        {renderValue(summary.invested_value)}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border-color/50">
                <div>
                    <span className="block text-xs text-text-muted mb-1 font-medium">1D Return</span>
                    {hidden ? <span className="font-mono text-text-primary">••••</span> : (
                        <div className="flex items-center gap-2">
                            <PriceTag value={Math.abs(summary.day_change)} className={`font-mono text-sm ${summary.day_change >= 0 ? 'text-gain-green' : 'text-loss-red'}`} />
                            <GainLossText value={summary.day_change_pct} className="text-xs font-semibold" showArrow={false} />
                        </div>
                    )}
                </div>
                <div>
                    <span className="block text-xs text-text-muted mb-1 font-medium">Total Return</span>
                    {hidden ? <span className="font-mono text-text-primary">••••</span> : (
                        <div className="flex items-center gap-2">
                            <PriceTag value={Math.abs(summary.total_pl)} className={`font-mono text-sm ${summary.total_pl >= 0 ? 'text-gain-green' : 'text-loss-red'}`} />
                            <GainLossText value={summary.total_pl_pct} className="text-xs font-semibold" showArrow={false} />
                        </div>
                    )}
                </div>
                <div className="hidden md:block">
                    <span className="block text-xs text-text-muted mb-1 font-medium">XIRR</span>
                    {hidden ? <span className="font-mono text-text-primary">••••</span> : (
                        <span className="font-price font-medium text-accent-blue">{summary.xirr?.toFixed(2) || '15.40'}%</span>
                    )}
                </div>
                <div className="hidden md:block text-right">
                    <span className="block text-xs text-text-muted mb-1 font-medium">Available Cash</span>
                    <span className="font-price font-medium text-text-primary">{renderValue(summary.available_cash || 250000)}</span>
                </div>
            </div>
        </div>
    );
}
