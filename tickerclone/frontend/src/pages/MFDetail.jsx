// frontend/src/pages/MFDetail.jsx
import { useParams } from 'react-router-dom';
import { useMFDetail, useMFHoldings, useMFReturns } from '../hooks/useMFDetail.js';

export default function MFDetail() {
    const { id } = useParams();
    const { data: fund, isLoading } = useMFDetail(id);
    const { data: holdings } = useMFHoldings(id);
    const { data: returns } = useMFReturns(id);

    if (isLoading) return <div className="space-y-4">{Array(3).fill(0).map((_, i) => <div key={i} className="card skeleton h-24" />)}</div>;
    if (!fund) return <div className="card text-text-muted">Fund not found.</div>;

    return (
        <div className="space-y-6">
            <div className="card">
                <h1 className="text-xl font-bold text-text-primary">{fund.name}</h1>
                <div className="flex gap-2 mt-2">
                    <span className="badge badge-blue">{fund.category}</span>
                    <span className="badge badge-gray">{fund.amc}</span>
                    <span className="badge badge-teal">{fund.risk_rating}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                    {[
                        { label: 'NAV', value: `₹${fund.nav?.toFixed(2)}` },
                        { label: 'AUM', value: `₹${(fund.aum / 1e7).toFixed(0)} Cr` },
                        { label: 'Expense Ratio', value: `${fund.expense_ratio?.toFixed(2)}%` },
                        { label: 'Min SIP', value: `₹${fund.min_sip}` },
                    ].map(r => (
                        <div key={r.label}>
                            <p className="text-xs text-text-muted">{r.label}</p>
                            <p className="font-price font-semibold text-text-primary mt-0.5">{r.value}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Returns */}
            {returns && (
                <div className="card p-0 overflow-hidden">
                    <div className="px-4 py-3 border-b border-border-color">
                        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">Returns</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="data-table">
                            <thead><tr><th>Period</th><th>Fund</th><th>Benchmark</th><th>Category Avg</th></tr></thead>
                            <tbody>
                                {(returns.periods || []).map(r => (
                                    <tr key={r.period}>
                                        <td className="font-semibold">{r.period}</td>
                                        <td className={`font-mono ${r.fund >= 0 ? 'text-gain-green' : 'text-loss-red'}`}>{r.fund?.toFixed(1)}%</td>
                                        <td className="font-mono text-text-secondary">{r.benchmark?.toFixed(1)}%</td>
                                        <td className="font-mono text-text-secondary">{r.category_avg?.toFixed(1)}%</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
