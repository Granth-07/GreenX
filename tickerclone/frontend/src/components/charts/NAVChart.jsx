// frontend/src/components/charts/NAVChart.jsx
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { format, parseISO } from 'date-fns';
import { chartColors } from '../../styles/theme.js';

export default function NAVChart({ data }) {
    if (!data || data.length === 0) return <div className="h-full flex items-center justify-center text-text-muted">No NAV Data</div>;

    const formatted = data.map(d => ({
        ...d,
        dateFormatted: format(parseISO(d.date), 'dd MMM yyyy')
    }));

    // Find min and max NAV to set tight domain
    const navs = data.map(d => d.nav);
    const min = Math.floor(Math.min(...navs) * 0.95);
    const max = Math.ceil(Math.max(...navs) * 1.05);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={formatted} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
                <XAxis 
                    dataKey="dateFormatted" 
                    stroke={chartColors.axis}
                    tick={{ fill: chartColors.axis, fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    tickLine={false}
                    axisLine={false}
                    minTickGap={30}
                />
                <YAxis 
                    domain={[min, max]}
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
                />
                <Line 
                    type="monotone" 
                    dataKey="nav" 
                    name="NAV (₹)" 
                    stroke={chartColors.accent} 
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: chartColors.accent, stroke: chartColors.tooltip, strokeWidth: 2 }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}
