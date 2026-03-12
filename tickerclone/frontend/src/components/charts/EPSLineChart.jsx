// frontend/src/components/charts/EPSLineChart.jsx
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { chartColors } from '../../styles/theme.js';

export default function EPSLineChart({ data }) {
    if (!data || data.length === 0) return <div className="h-full flex items-center justify-center text-text-muted">No EPS data</div>;

    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
                <XAxis 
                    dataKey="period" 
                    stroke={chartColors.axis}
                    tick={{ fill: chartColors.axis, fontSize: 11, fontFamily: 'Inter' }}
                    tickLine={false}
                    axisLine={false}
                    padding={{ left: 20, right: 20 }}
                />
                <YAxis 
                    stroke={chartColors.axis}
                    tick={{ fill: chartColors.axis, fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `₹${v}`}
                />
                <Tooltip 
                    contentStyle={{ backgroundColor: chartColors.tooltip, borderColor: chartColors.grid, borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ color: '#F9FAFB', fontFamily: 'JetBrains Mono' }}
                    labelStyle={{ color: '#9CA3AF', marginBottom: '4px' }}
                    formatter={(value) => [`₹${value.toFixed(2)}`, 'EPS (₹)']}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} iconType="circle" />
                <Line 
                    type="monotone" 
                    dataKey="eps" 
                    name="EPS (₹)" 
                    stroke={chartColors.accent} 
                    strokeWidth={2}
                    dot={{ r: 4, fill: chartColors.bgSurface, stroke: chartColors.accent, strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: chartColors.accent, stroke: chartColors.tooltip, strokeWidth: 2 }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}
