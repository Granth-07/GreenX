// frontend/src/components/charts/VolumeChart.jsx
import { createChart } from 'lightweight-charts';
import { useEffect, useRef } from 'react';
import { chartColors } from '../../styles/theme.js';

/**
 * Attaches to an existing PriceChart or runs standalone
 */
export default function VolumeChart({ data, height = 100 }) {
    const containerRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const chart = createChart(containerRef.current, {
            height: height,
            layout: {
                background: { type: 'solid', color: 'transparent' },
                textColor: chartColors.axis,
                fontFamily: 'JetBrains Mono',
                fontSize: 10
            },
            grid: {
                vertLines: { color: chartColors.grid, style: 3 },
                horzLines: { visible: false },
            },
            rightPriceScale: {
                borderVisible: false,
                scaleMargins: { top: 0.1, bottom: 0 },
            },
            timeScale: {
                borderVisible: false,
                timeVisible: true,
            },
        });

        const volumeSeries = chart.addHistogramSeries({
            color: chartColors.volume,
            priceFormat: { type: 'volume' },
            priceScaleId: '', // set as overlay by default
        });

        if (data && data.length > 0) {
            // Data expects { time, value, color (optional) }
            const sorted = [...data].sort((a, b) => {
                const ta = typeof a.time === 'string' ? new Date(a.time).getTime() : a.time;
                const tb = typeof b.time === 'string' ? new Date(b.time).getTime() : b.time;
                return ta - tb;
            });
            volumeSeries.setData(sorted);
            chart.timeScale().fitContent();
        }

        const handleResize = () => {
            if (containerRef.current) {
                chart.applyOptions({ width: containerRef.current.clientWidth });
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize();

        return () => {
            window.removeEventListener('resize', handleResize);
            chart.remove();
        };
    }, [data, height]);

    return <div ref={containerRef} className="w-full relative" style={{ height: `${height}px` }} />;
}
