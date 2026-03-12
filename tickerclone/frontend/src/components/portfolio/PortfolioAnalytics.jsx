// frontend/src/components/portfolio/PortfolioAnalytics.jsx
import AllocationPieChart from '../charts/AllocationPieChart.jsx';

export default function PortfolioAnalytics({ data }) {
    if (!data) return null;

    // We expect data to have allocations for asset class and sectors
    const assetData = [
        { name: 'Equity', value: data.equity_pct || 75 },
        { name: 'Debt', value: data.debt_pct || 15 },
        { name: 'Gold', value: data.gold_pct || 5 },
        { name: 'Cash', value: data.cash_pct || 5 },
    ].filter(d => d.value > 0);

    const sectorData = data.sector_allocation ? Object.entries(data.sector_allocation).map(([k, v]) => ({ name: k, value: v })) : [
        { name: 'Financials', value: 35 },
        { name: 'IT', value: 25 },
        { name: 'Energy', value: 15 },
        { name: 'FMCG', value: 10 },
        { name: 'Others', value: 15 },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card flex flex-col h-80">
                <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4 border-b border-border-color pb-2">Asset Allocation</h3>
                <div className="flex-1 min-h-0">
                    <AllocationPieChart data={assetData} />
                </div>
            </div>
            <div className="card flex flex-col h-80">
                <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4 border-b border-border-color pb-2">Sector Weightage</h3>
                <div className="flex-1 min-h-0">
                    <AllocationPieChart data={sectorData} />
                </div>
            </div>
        </div>
    );
}
