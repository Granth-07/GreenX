// frontend/src/components/dashboard/CuratedScreensList.jsx
import { Filter, ChevronRight, Zap, TrendingUp, ShieldCheck, Gem } from 'lucide-react';

const curatedScreens = [
    { id: 'c1', name: 'Cash Rich Small Caps', desc: 'Market Cap < 5000Cr, high cash flow, low debt.', icon: <Zap size={18} className="text-warn-amber" /> },
    { id: 'c2', name: 'Consistent Compounders', desc: '15%+ ROCE, sales & profit growth for 5 years.', icon: <TrendingUp size={18} className="text-gain-green" /> },
    { id: 'c3', name: 'Debt Free Dividend Chasers', desc: 'Zero debt companies with > 3% dividend yield.', icon: <ShieldCheck size={18} className="text-accent-blue" /> },
    { id: 'c4', name: 'Magic Formula', desc: 'High earning yield and high return on capital.', icon: <Gem size={18} className="text-accent-teal" /> },
];

export default function CuratedScreensList() {
    return (
        <div className="card h-full flex flex-col p-0">
            <div className="p-4 border-b border-border-color flex items-center gap-2">
                <Filter size={16} className="text-text-secondary" />
                <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">Curated Screens</h2>
            </div>
            <div className="flex-1 p-2 space-y-1 overflow-y-auto">
                {curatedScreens.map(s => (
                    <button 
                        key={s.id}
                        className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-bg-elevated transition-colors text-left group"
                        onClick={() => window.location.href = `/screener?screen=${s.id}`}
                    >
                        <div className="flex gap-3 items-center">
                            <div className="w-8 h-8 rounded-full bg-bg-surface flex items-center justify-center shrink-0 border border-border-color">
                                {s.icon}
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-text-primary group-hover:text-accent-blue transition-colors">{s.name}</h3>
                                <p className="text-xs text-text-muted mt-0.5 line-clamp-1">{s.desc}</p>
                            </div>
                        </div>
                        <ChevronRight size={18} className="text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                ))}
            </div>
        </div>
    );
}
