// frontend/src/components/dashboard/MMIHistory.jsx
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { format, parseISO } from 'date-fns';
import { chartColors } from '../../styles/theme.js';

export default function MMIHistory({ data }) {
    if (!data || data.length === 0) return <div className="h-full flex items-center justify-center text-text-muted text-sm">No history available</div>;

    const formattedData = data.map(d => ({
        ...d,
        formattedDate: format(parseISO(d.date), 'dd MMM')
    }));

    return (
        <div className="w-full h-48 mt-4">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <XAxis 
                        dataKey="formattedDate" 
                        stroke={chartColors.axis}
                        tick={{ fill: chartColors.axis, fontSize: 10, fontFamily: 'JetBrains Mono' }}
                        tickLine={false}
                        axisLine={false}
                        minTickGap={20}
                    />
                    <YAxis 
                        domain={[0, 100]} 
                        stroke={chartColors.axis}
                        tick={{ fill: chartColors.axis, fontSize: 10, fontFamily: 'JetBrains Mono' }}
                        tickLine={false}
                        axisLine={false}
                        ticks={[0, 25, 50, 75, 100]}
                    />
                    <Tooltip 
                        contentStyle={{ backgroundColor: chartColors.tooltip, borderColor: chartColors.grid, borderRadius: '8px', fontSize: '12px' }}
                        itemStyle={{ color: '#F9FAFB', fontFamily: 'JetBrains Mono' }}
                        labelStyle={{ color: '#9CA3AF', marginBottom: '4px' }}
                    />
                    <ReferenceLine y={50} stroke={chartColors.grid} strokeDasharray="3 3" />
                    <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke={chartColors.accent} 
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 4, fill: chartColors.accent, stroke: chartColors.tooltip, strokeWidth: 2 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
