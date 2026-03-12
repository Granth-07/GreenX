// frontend/src/components/charts/RollingReturnsChart.jsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, ReferenceLine, Cell } from 'recharts';
import { chartColors } from '../../styles/theme.js';

export default function RollingReturnsChart({ data }) {
    if (!data || data.length === 0) return <div className="h-full flex items-center justify-center text-text-muted">No returns data</div>;

    // Formatting data for simple display
    const mapped = [
        { period: '1M', value: data['1M'] },
        { period: '3M', value: data['3M'] },
        { period: '6M', value: data['6M'] },
        { period: '1Y', value: data['1Y'] },
        { period: '3Y', value: data['3Y'] },
        { period: '5Y', value: data['5Y'] },
    ].filter(d => d.value !== undefined && d.value !== null);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mapped} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
                <XAxis 
                    dataKey="period" 
                    stroke={chartColors.axis}
                    tick={{ fill: chartColors.axis, fontSize: 11, fontFamily: 'Inter' }}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis 
                    stroke={chartColors.axis}
                    tick={{ fill: chartColors.axis, fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${v}%`}
                />
                <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ backgroundColor: chartColors.tooltip, borderColor: chartColors.grid, borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ fontFamily: 'JetBrains Mono', color: '#F9FAFB' }}
                    formatter={(value) => [`${value.toFixed(2)}%`, 'Return']}
                />
                <ReferenceLine y={0} stroke={chartColors.border} />
                <Bar dataKey="value" name="Return" radius={[4, 4, 0, 0]} maxBarSize={40}>
                    {mapped.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.value >= 0 ? chartColors.gain : chartColors.loss} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}
