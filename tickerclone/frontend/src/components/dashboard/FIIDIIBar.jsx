// frontend/src/components/dashboard/FIIDIIBar.jsx
import { useFiiDii } from '../../hooks/useMarket.js';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts';
import { format, parseISO } from 'date-fns';
import { chartColors } from '../../styles/theme.js';

export default function FIIDIIBar() {
    const { data: fiidii, isLoading } = useFiiDii();

    if (isLoading) return <div className="card skeleton h-64" />;
    if (!fiidii || fiidii.length === 0) return <div className="card h-64 flex items-center justify-center text-text-muted">No FII/DII Data available</div>;

    const formattedData = [...fiidii].reverse().slice(0, 10).map(d => ({ // Last 10 days
        ...d,
        formattedDate: format(parseISO(d.date), 'dd MMM')
    }));

    return (
        <div className="card h-full flex flex-col">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4 px-2">FII / DII Activity (₹ Cr)</h2>
            <div className="flex-1 w-full min-h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={formattedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis 
                            dataKey="formattedDate" 
                            stroke={chartColors.axis}
                            tick={{ fill: chartColors.axis, fontSize: 10, fontFamily: 'JetBrains Mono' }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis 
                            stroke={chartColors.axis}
                            tick={{ fill: chartColors.axis, fontSize: 10, fontFamily: 'JetBrains Mono' }}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(v) => `${v > 0 ? '+' : ''}${v / 1000}k`}
                        />
                        <Tooltip 
                            contentStyle={{ backgroundColor: chartColors.tooltip, borderColor: chartColors.grid, borderRadius: '8px', fontSize: '12px' }}
                            itemStyle={{ fontFamily: 'JetBrains Mono' }}
                            labelStyle={{ color: '#9CA3AF', marginBottom: '4px' }}
                            formatter={(value) => [`₹${value.toLocaleString('en-IN')} Cr`, undefined]}
                        />
                        <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} iconType="circle" />
                        <ReferenceLine y={0} stroke={chartColors.grid} />
                        <Bar dataKey="fii_net" name="FII Net" fill={chartColors.accent} radius={[2, 2, 0, 0]} maxBarSize={40} />
                        <Bar dataKey="dii_net" name="DII Net" fill={chartColors.teal} radius={[2, 2, 0, 0]} maxBarSize={40} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
