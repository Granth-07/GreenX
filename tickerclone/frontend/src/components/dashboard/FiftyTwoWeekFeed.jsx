// frontend/src/components/dashboard/FiftyTwoWeekFeed.jsx
import { useQuery } from '@tanstack/react-query';
import { marketService } from '../../services/marketService.js';
import { ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import PriceTag from '../shared/PriceTag.jsx';

export default function FiftyTwoWeekFeed() {
    const { data: highs, isLoading: loadingHighs } = useQuery({ 
        queryKey: ['market', '52w', 'high'], 
        queryFn: () => marketService.get52Week('high') 
    });

    if (loadingHighs) return <div className="card skeleton h-64" />;
    
    const displayList = highs || [
        { symbol: 'TATASTEEL', name: 'Tata Steel Ltd', cmp: 165.40, hit_date: new Date().toISOString() },
        { symbol: 'BHARTIARTL', name: 'Bharti Airtel Ltd', cmp: 1240.00, hit_date: new Date().toISOString() },
        { symbol: 'SUNPHARMA', name: 'Sun Pharma Ind', cmp: 1580.65, hit_date: new Date().toISOString() },
        { symbol: 'ZOMATO', name: 'Zomato Ltd', cmp: 185.20, hit_date: new Date().toISOString() },
    ];

    return (
        <div className="card h-full flex flex-col">
            <div className="flex items-center justify-between mb-4 px-2">
                <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">52W Highs/Lows</h2>
            </div>
            <div className="flex-1 overflow-y-auto pr-2 space-y-1">
                {displayList.map((item, i) => (
                    <div key={`${item.symbol}-${i}`} className="flex items-center justify-between p-2 rounded-lg hover:bg-bg-elevated transition-colors cursor-pointer" onClick={() => window.location.href = `/stocks/${item.symbol}`}>
                        <div className="flex items-center gap-3 w-full min-w-0">
                            <ArrowUpCircle size={16} className="text-gain-green shrink-0" />
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-text-primary truncate">{item.symbol}</p>
                                <p className="text-xs text-text-muted truncate">{item.name || 'Company Name'}</p>
                            </div>
                            <div className="shrink-0 text-right">
                                <PriceTag value={item.cmp} className="font-semibold" />
                                <p className="text-[10px] text-text-muted mt-0.5 uppercase">52W High</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="pt-3 border-t border-border-color mt-2">
                <button className="text-xs text-text-muted hover:text-text-primary w-full text-center font-medium">
                    View Complete List
                </button>
            </div>
        </div>
    );
}
