// frontend/src/components/charts/AllocationPieChart.jsx
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { chartColors } from '../../styles/theme.js';

const COLORS = [chartColors.accent, chartColors.teal, '#F59E0B', '#8B5CF6', '#EC4899', '#64748B'];

export default function AllocationPieChart({ data, nameKey = 'name', valKey = 'value' }) {
    if (!data || data.length === 0) return <div className="h-full flex items-center justify-center text-text-muted">No allocation data</div>;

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
                    data={data}
                    cx="50%"
                    cy="45%"
                    labelLine={false}
                    label={renderCustomizedLabel}
                    outerRadius={80}
                    dataKey={valKey}
                    nameKey={nameKey}
                    stroke={chartColors.tooltip}
                    strokeWidth={2}
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip 
                    contentStyle={{ backgroundColor: chartColors.tooltip, borderColor: chartColors.grid, borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ color: '#F9FAFB', fontFamily: 'Inter' }}
                    formatter={(value) => [`${value}%`, undefined]}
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
