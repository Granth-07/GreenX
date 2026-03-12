// frontend/src/components/charts/FundamentalsBarChart.jsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { chartColors } from '../../styles/theme.js';
import { formatCompact } from '../../utils/formatters.js';

export default function FundamentalsBarChart({ data, dataKey1, dataKey2, name1, name2 }) {
    if (!data || data.length === 0) return <div className="h-full flex items-center justify-center text-text-muted">No data</div>;

    const formatLabel = (val) => {
        // If data is in Cr already, we just format
        return `₹${formatCompact(val)}Cr`;
    };

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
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
                    tickFormatter={(v) => formatCompact(v)}
                />
                <Tooltip 
                    cursor={{ fill: '#1F2937' }}
                    contentStyle={{ backgroundColor: chartColors.tooltip, borderColor: chartColors.grid, borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ fontFamily: 'JetBrains Mono' }}
                    formatter={(value) => [formatLabel(value), undefined]}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} iconType="circle" />
                <Bar dataKey={dataKey1} name={name1} fill={chartColors.accent} radius={[2, 2, 0, 0]} maxBarSize={40} />
                {dataKey2 && (
                    <Bar dataKey={dataKey2} name={name2} fill={chartColors.teal} radius={[2, 2, 0, 0]} maxBarSize={40} />
                )}
            </BarChart>
        </ResponsiveContainer>
    );
}
