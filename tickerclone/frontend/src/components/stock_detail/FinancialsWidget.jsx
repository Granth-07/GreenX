// frontend/src/components/stock_detail/FinancialsWidget.jsx
import { useState } from 'react';
import Tabs from '../shared/Tabs.jsx';
import FundamentalsBarChart from '../charts/FundamentalsBarChart.jsx';
import EPSLineChart from '../charts/EPSLineChart.jsx';

// Mock financial data generator
const generateMockFinancials = (baseRev) => {
    return Array.from({ length: 5 }).map((_, i) => ({
        period: `FY${20 + i}`,
        revenue: baseRev * (1 + (i * 0.15)),
        profit: (baseRev * 0.15) * (1 + (i * 0.2)),
        eps: (baseRev / 1000) * (1 + (i * 0.22))
    }));
};

export default function FinancialsWidget({ stock }) {
    const [view, setView] = useState('income');
    const [periodStr, setPeriodStr] = useState('annual');

    if (!stock) return <div className="card skeleton h-96" />;

    // Use mock data until API is ready
    const data = generateMockFinancials(stock.market_cap / 10);

    const tabs = [
        { id: 'income', label: 'Income' },
        { id: 'eps', label: 'EPS Trend' }
    ];

    return (
        <div className="card flex flex-col h-[450px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-border-color pb-4">
                <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">Financials</h2>
                <div className="flex items-center gap-4">
                    <Tabs tabs={tabs} active={view} onChange={setView} />
                    <div className="bg-bg-elevated p-1 rounded-md flex text-xs font-medium">
                        <button 
                            className={`px-3 py-1 rounded transition-colors ${periodStr === 'annual' ? 'bg-bg-surface text-text-primary shadow-sm' : 'text-text-muted hover:text-text-primary'}`}
                            onClick={() => setPeriodStr('annual')}
                        >
                            Annual
                        </button>
                        <button 
                            className={`px-3 py-1 rounded transition-colors ${periodStr === 'quarterly' ? 'bg-bg-surface text-text-primary shadow-sm' : 'text-text-muted hover:text-text-primary'}`}
                            onClick={() => setPeriodStr('quarterly')}
                        >
                            Quarterly
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex-1 w-full min-h-0">
                {view === 'income' ? (
                    <FundamentalsBarChart 
                        data={data} 
                        dataKey1="revenue" 
                        dataKey2="profit"
                        name1="Revenue"
                        name2="Net Profit"
                    />
                ) : (
                    <EPSLineChart data={data} />
                )}
            </div>
            <div className="mt-4 pt-3 border-t border-border-color text-center">
                <a href="#full-financials" className="text-xs text-accent-blue hover:text-blue-400 font-medium">View Detailed Financial Statements →</a>
            </div>
        </div>
    );
}
