// frontend/src/components/dashboard/MMIGauge.jsx
import { useMMI } from '../../hooks/useMarket.js';

export default function MMIGauge() {
    const { data: mmi, isLoading } = useMMI();

    if (isLoading) return <div className="skeleton h-48 w-full rounded-xl" />;

    const score = mmi?.score || 0;
    
    // Convert 0-100 to rotation degrees (-90 to 90)
    const rotation = -90 + (score / 100) * 180;
    
    // Choose color based on zone
    let color = '#EF4444'; // Red (Extreme Fear)
    if (score > 25) color = '#F59E0B'; // Amber (Fear)
    if (score > 50) color = '#10B981'; // Green (Greed)
    if (score > 75) color = '#14B8A6'; // Teal (Extreme Greed)

    return (
        <div className="flex flex-col items-center justify-center p-4">
            <div className="relative w-48 h-24 overflow-hidden border-b-8 border-bg-surface flex justify-center pb-2">
                {/* Gauge Background Rainbow */}
                <div 
                    className="absolute top-0 left-0 w-48 h-48 rounded-full border-[1.5rem] border-transparent"
                    style={{ 
                        borderTopColor: '#EF4444', 
                        borderRightColor: '#10B981', 
                        borderLeftColor: '#F59E0B',
                        borderBottomColor: '#14B8A6',
                        transform: 'rotate(45deg)',
                        opacity: 0.2
                    }}
                />
                
                {/* Needle */}
                <div 
                    className="absolute bottom-[-4px] left-[50%] w-1 h-20 bg-text-primary origin-bottom -ml-[2px] transition-transform duration-1000 ease-out z-10"
                    style={{ transform: `rotate(${rotation}deg)` }}
                >
                    <div className="absolute -top-1 -left-1 w-3 h-3 rounded-full bg-text-primary" />
                </div>
                
                {/* Center Pin */}
                <div className="absolute bottom-[-10px] w-5 h-5 bg-bg-surface rounded-full z-20 border-border-color border border-t-0" />
            </div>
            
            <div className="mt-6 text-center">
                <div className="text-5xl font-price font-bold" style={{ color }}>
                    {score.toFixed(0)}
                </div>
                <div className="text-sm font-semibold uppercase tracking-wider text-text-secondary mt-1">
                    {mmi?.zone}
                </div>
            </div>
        </div>
    );
}
