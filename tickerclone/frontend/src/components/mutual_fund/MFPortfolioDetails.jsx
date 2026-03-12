// frontend/src/components/mutual_fund/MFPortfolioDetails.jsx
import AllocationPieChart from '../charts/AllocationPieChart.jsx';
import { useScreenerResults } from '../../hooks/useScreener.js'; // To fetch top holdings mock data

export default function MFPortfolioDetails({ fund }) {
    // Fetch mock stocks to act as holdings
    const { data: results } = useScreenerResults({ page: 1, limit: 10 });
    const topHoldings = results?.data || results || [];

    if (!fund) return <div className="card skeleton h-96" />;

    const marketCapMap = {
        'Large Cap': fund.holdings_large_cap || 65,
        'Mid Cap': fund.holdings_mid_cap || 25,
        'Small Cap': fund.holdings_small_cap || 10
    };

    const capData = Object.entries(marketCapMap).map(([k, v]) => ({ name: k, value: v }));

    return (
        <div className="card flex flex-col lg:flex-row h-[450px] p-0 overflow-hidden">
            {/* Left side: Allocation Charts */}
            <div className="w-full lg:w-1/3 flex flex-col border-b lg:border-b-0 lg:border-r border-border-color shrink-0">
                <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider p-4 border-b border-border-color">Portfolio Mix</h2>
                
                <div className="flex-1 flex flex-col items-center justify-center p-4">
                    <h3 className="text-xs font-semibold text-text-muted mb-2">By Market Cap</h3>
                    <div className="w-full h-40">
                        <AllocationPieChart data={capData} />
                    </div>
                </div>
                
                <div className="p-4 border-t border-border-color bg-bg-surface">
                    <div className="flex justify-between text-xs mb-2">
                        <span className="text-text-muted">P/E Ratio</span>
                        <span className="font-semibold text-text-primary">28.4</span>
                    </div>
                    <div className="flex justify-between text-xs mb-2">
                        <span className="text-text-muted">P/B Ratio</span>
                        <span className="font-semibold text-text-primary">4.1</span>
                    </div>
                    <div className="flex justify-between text-xs">
                        <span className="text-text-muted">Turnover Ratio</span>
                        <span className="font-semibold text-text-primary">42%</span>
                    </div>
                </div>
            </div>

            {/* Right side: Top Holdings Table */}
            <div className="w-full lg:w-2/3 flex flex-col min-h-0">
                <div className="flex justify-between items-center p-4 border-b border-border-color">
                    <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">Top 10 Holdings</h2>
                    <span className="text-xs text-text-muted">Total Stocks: 54</span>
                </div>
                <div className="flex-1 overflow-y-auto">
                    <table className="data-table w-full">
                        <thead className="sticky top-0 bg-bg-elevated z-10 border-b border-border-color">
                            <tr>
                                <th className="rounded-none bg-bg-elevated">Company</th>
                                <th className="text-right bg-bg-elevated">Sector</th>
                                <th className="text-right rounded-none bg-bg-elevated w-24">Assets %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {topHoldings.map((stock, i) => {
                                // Mock weightage decreasing
                                const weight = (9 - i * 0.5).toFixed(2);
                                return (
                                    <tr key={stock.symbol} className="hover:bg-bg-elevated transition-colors cursor-pointer" onClick={() => window.location.href = `/stocks/${stock.symbol}`}>
                                        <td>
                                            <div className="font-semibold text-sm text-text-primary hover:text-accent-blue transition-colors line-clamp-1">{stock.name}</div>
                                        </td>
                                        <td className="text-right text-xs text-text-muted">{stock.sector}</td>
                                        <td className="text-right">
                                            <span className="font-mono text-sm font-medium">{weight}%</span>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
