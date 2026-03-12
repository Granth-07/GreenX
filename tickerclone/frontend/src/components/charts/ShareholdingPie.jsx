// frontend/src/components/charts/ShareholdingPie.jsx
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { chartColors } from '../../styles/theme.js';

const COLORS = {
    'Promoters': chartColors.accent,
    'FII': chartColors.teal,
    'DII': '#F59E0B',
    'Public': '#8B5CF6',
    'Others': '#64748B'
};

export default function ShareholdingPie({ data }) {
    if (!data) return <div className="h-full flex items-center justify-center text-text-muted">No shareholding data</div>;

    // Transform object to array
    const chartData = Object.entries(data)
        .map(([key, value]) => ({
            name: key.charAt(0).toUpperCase() + key.slice(1),
            value: value
        }))
        .filter(d => d.value > 0);

    const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
        const RADIAN = Math.PI / 180;
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);

        if (percent < 0.05) return null;

        return (
            <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="bold">
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        );
    };

    return (
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={chartData}
                    cx="50%"
                    cy="45%"
                    labelLine={false}
                    label={renderCustomizedLabel}
                    outerRadius={80}
                    dataKey="value"
                    nameKey="name"
                    stroke={chartColors.tooltip}
                    strokeWidth={2}
                >
                    {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[entry.name] || COLORS['Others']} />
                    ))}
                </Pie>
                <Tooltip 
                    contentStyle={{ backgroundColor: chartColors.tooltip, borderColor: chartColors.grid, borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ color: '#F9FAFB', fontFamily: 'Inter' }}
                    formatter={(value) => [`${value.toFixed(2)}%`, undefined]}
                />
                <Legend 
                    layout="horizontal" 
                    verticalAlign="bottom" 
                    align="center"
                    iconType="circle"
                    wrapperStyle={{ fontSize: '11px', color: '#9CA3AF' }}
                />
            </PieChart>
        </ResponsiveContainer>
    );
}
