// frontend/src/components/charts/PriceChart.jsx
import { createChart } from 'lightweight-charts';
import { useEffect, useRef } from 'react';
import { chartColors } from '../../styles/theme.js';

export default function PriceChart({ data, timeRange, onTimeRangeChange }) {
    const chartContainerRef = useRef(null);
    const chartRef = useRef(null);

    useEffect(() => {
        if (!chartContainerRef.current) return;

        const chart = createChart(chartContainerRef.current, {
            layout: {
                background: { type: 'solid', color: 'transparent' },
                textColor: chartColors.axis,
                fontFamily: 'JetBrains Mono',
                fontSize: 11
            },
            grid: {
                vertLines: { color: chartColors.grid, style: 3 },
                horzLines: { color: chartColors.grid, style: 3 },
            },
            rightPriceScale: {
                borderVisible: false,
                alignLabels: true
            },
            timeScale: {
                borderVisible: false,
                timeVisible: true,
                secondsVisible: false,
            },
            crosshair: {
                mode: 1, // Magnet
                vertLine: { color: chartColors.axis, width: 1, style: 3, labelBackgroundColor: chartColors.tooltip },
                horzLine: { color: chartColors.axis, width: 1, style: 3, labelBackgroundColor: chartColors.tooltip },
            },
        });

        const lineSeries = chart.addLineSeries({
            color: chartColors.accent,
            lineWidth: 2,
            crosshairMarkerVisible: true,
            crosshairMarkerRadius: 4,
            crosshairMarkerBorderColor: chartColors.tooltip,
            crosshairMarkerBackgroundColor: chartColors.accent,
        });

        // Set data (mock expects {time, value} format)
        if (data && data.length > 0) {
            // Sort by time just in case
            const sorted = [...data].sort((a, b) => {
                const ta = typeof a.time === 'string' ? new Date(a.time).getTime() : a.time;
                const tb = typeof b.time === 'string' ? new Date(b.time).getTime() : b.time;
                return ta - tb;
            });
            lineSeries.setData(sorted);
            chart.timeScale().fitContent();
        }

        chartRef.current = chart;

        const handleResize = () => {
            if (chartContainerRef.current) {
                chart.applyOptions({ width: chartContainerRef.current.clientWidth });
            }
        };

        window.addEventListener('resize', handleResize);
        
        // Initial resize to fit container
        handleResize();

        return () => {
            window.removeEventListener('resize', handleResize);
            chart.remove();
        };
    }, [data]);

    return (
        <div className="w-full h-full relative" ref={chartContainerRef} />
    );
}
