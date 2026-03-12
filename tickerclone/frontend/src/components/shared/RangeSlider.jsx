// frontend/src/components/shared/RangeSlider.jsx
import { useEffect, useState, useRef } from 'react';

/**
 * Dual thumb range slider for Screener filters
 */
export default function RangeSlider({
    min,
    max,
    value,
    onChange,
    step = 1,
    formatLabel = (v) => v
}) {
    const [localValue, setLocalValue] = useState(value || [min, max]);
    const trackRef = useRef(null);
    const isDragging = useRef(null); // 'min' or 'max'

    useEffect(() => {
        setLocalValue(value || [min, max]);
    }, [value, min, max]);

    const getPercent = (val) => Math.round(((val - min) / (max - min)) * 100);

    const handlePointerDown = (index) => (e) => {
        isDragging.current = index === 0 ? 'min' : 'max';
        document.addEventListener('pointermove', handlePointerMove);
        document.addEventListener('pointerup', handlePointerUp);
    };

    const handlePointerMove = (e) => {
        if (!trackRef.current || !isDragging.current) return;
        const rect = trackRef.current.getBoundingClientRect();
        let percent = (e.clientX - rect.left) / rect.width;
        percent = Math.max(0, Math.min(1, percent));
        
        const rawVal = min + (max - min) * percent;
        // Snap to step
        const steppedVal = Math.round(rawVal / step) * step;
        const clampedVal = Math.max(min, Math.min(max, steppedVal));

        setLocalValue(prev => {
            const next = [...prev];
            if (isDragging.current === 'min') {
                next[0] = Math.min(clampedVal, next[1]);
            } else {
                next[1] = Math.max(clampedVal, next[0]);
            }
            return next;
        });
    };

    const handlePointerUp = () => {
        isDragging.current = null;
        document.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerup', handlePointerUp);
        setLocalValue(current => {
            onChange(current);
            return current;
        });
    };

    const leftPercent = getPercent(localValue[0]);
    const rightPercent = getPercent(localValue[1]);

    return (
        <div className="py-4">
            <div className="flex justify-between text-xs text-text-secondary mb-3 font-mono">
                <span>{formatLabel(localValue[0])}</span>
                <span>{formatLabel(localValue[1])}</span>
            </div>
            
            <div className="relative h-1.5 bg-bg-elevated rounded-full" ref={trackRef}>
                {/* Active Track */}
                <div 
                    className="absolute h-full bg-accent-blue rounded-full"
                    style={{ left: `${leftPercent}%`, right: `${100 - rightPercent}%` }}
                />
                
                {/* Min Thumb */}
                <div
                    className="absolute top-1/2 -mt-2 -ml-2 w-4 h-4 bg-white rounded-full shadow cursor-grab active:cursor-grabbing border-2 border-accent-blue"
                    style={{ left: `${leftPercent}%` }}
                    onPointerDown={handlePointerDown(0)}
                />
                
                {/* Max Thumb */}
                <div
                    className="absolute top-1/2 -mt-2 -ml-2 w-4 h-4 bg-white rounded-full shadow cursor-grab active:cursor-grabbing border-2 border-accent-blue"
                    style={{ left: `${rightPercent}%` }}
                    onPointerDown={handlePointerDown(1)}
                />
            </div>
        </div>
    );
}
