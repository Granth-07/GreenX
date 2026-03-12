// frontend/src/components/stock_detail/ShareholdingWidget.jsx
import ShareholdingPie from '../charts/ShareholdingPie.jsx';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function ShareholdingWidget({ data }) {
    if (!data) return <div className="card skeleton h-96" />;

    // Calculate total to ensure it adds up (mock data might not)
    const total = Object.values(data).reduce((acc, val) => acc + val, 0);
    const normalizedData = Object.keys(data).reduce((acc, key) => {
        acc[key] = (data[key] / total) * 100;
        return acc;
    }, {});

    const latest = normalizedData;
    
    // Hardcoded previous quarter for trend indication (mock)
    const prev = {
        promoters: latest.promoters,
        fii: latest.fii - 0.5,
        dii: latest.dii + 0.3,
        public: latest.public + 0.2,
        others: latest.others
    };

    const categories = [
        { id: 'promoters', label: 'Promoters', color: 'bg-accent-blue' },
        { id: 'fii', label: 'FIIs', color: 'bg-accent-teal' },
        { id: 'dii', label: 'DIIs', color: 'bg-warn-amber' },
        { id: 'public', label: 'Public', color: 'bg-purple-500' },
        { id: 'others', label: 'Others', color: 'bg-slate-500' }
    ];

    return (
        <div className="card flex flex-col h-[450px]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-border-color">
                <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">Shareholding Pattern</h2>
                <span className="text-xs text-text-muted bg-bg-elevated px-2 py-1 rounded">As of Last Quarter</span>
            </div>

            <div className="flex-1 flex flex-col lg:flex-row items-center gap-6 min-h-0 pb-4">
                <div className="w-full lg:w-1/2 h-48 lg:h-full shrink-0">
                    <ShareholdingPie data={latest} />
                </div>
                
                <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-3 lg:pl-6 border-t lg:border-t-0 lg:border-l border-border-color/50 pt-4 lg:pt-0">
                    <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 mb-2 text-xs font-semibold text-text-secondary uppercase tracking-wider pb-2 border-b border-border-color">
                        <div>Category</div>
                        <div className="text-right">Holding</div>
                        <div className="text-right w-12 shrink-0">QoQ</div>
                    </div>
                    {categories.map(cat => {
                        const val = latest[cat.id] || 0;
                        if (val <= 0) return null;
                        
                        const prevVal = prev[cat.id] || 0;
                        const diff = val - prevVal;
                        
                        return (
                            <div key={cat.id} className="grid grid-cols-[1fr_auto_auto] gap-x-4 items-center group">
                                <div className="flex items-center gap-2 min-w-0">
                                    <div className={`w-2 h-2 rounded-full shrink-0 ${cat.color}`} />
                                    <span className="text-sm text-text-primary font-medium truncate group-hover:text-accent-blue transition-colors">{cat.label}</span>
                                </div>
                                <div className="text-right font-mono text-sm">{val.toFixed(2)}%</div>
                                <div className="text-right w-12 shrink-0 flex justify-end">
                                    {Math.abs(diff) < 0.05 ? (
                                        <Minus size={14} className="text-text-muted" />
                                    ) : diff > 0 ? (
                                        <TrendingUp size={14} className="text-gain-green" />
                                    ) : (
                                        <TrendingDown size={14} className="text-loss-red" />
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
