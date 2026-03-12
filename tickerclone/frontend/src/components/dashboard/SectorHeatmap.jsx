// frontend/src/components/dashboard/SectorHeatmap.jsx
import { useSectors } from '../../hooks/useMarket.js';
import GainLossText from '../shared/GainLossText.jsx';

export default function SectorHeatmap() {
    const { data: sectors, isLoading } = useSectors();

    if (isLoading) return <div className="card skeleton h-64" />;
    
    // In mock_data, there might not be sectors data, we will mock it here if empty
    const renderSectors = (sectors && sectors.length > 0) ? sectors : [
        { name: 'Nifty Bank', change_pct: -0.72 },
        { name: 'Nifty IT', change_pct: 1.25 },
        { name: 'Nifty Auto', change_pct: 0.45 },
        { name: 'Nifty Metal', change_pct: -1.15 },
        { name: 'Nifty FMCG', change_pct: -0.22 },
        { name: 'Nifty Pharma', change_pct: 0.88 },
        { name: 'Nifty Energy', change_pct: -2.34 },
        { name: 'Nifty Realty', change_pct: 2.10 },
        { name: 'Nifty Infra', change_pct: 0.15 }
    ];

    // Sort by absolute change for layout if desired, here just natural layout
    return (
        <div className="card h-full flex flex-col">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4 px-2">Sector Heatmap</h2>
            <div className="flex-1 grid grid-cols-3 gap-2 p-2 pt-0">
                {renderSectors.map(sector => {
                    const isPositive = sector.change_pct >= 0;
                    const changeAbs = Math.abs(sector.change_pct);
                    
                    // Determine intensity (0 to 1) based on max change ~3%
                    const intensity = Math.min(changeAbs / 3, 1);
                    
                    // Generate color: green or red base with opacity mapping to intensity
                    // We use Tailwind arbitrary values for backgrounds
                    const bgColor = isPositive 
                        ? `rgba(16, 185, 129, ${0.1 + (intensity * 0.4)})`  // gainGreen
                        : `rgba(239, 68, 68, ${0.1 + (intensity * 0.4)})`;  // lossRed

                    return (
                        <div 
                            key={sector.name}
                            className="rounded-lg flex flex-col items-center justify-center p-2 text-center transition-colors cursor-pointer hover:ring-2 hover:ring-border-color"
                            style={{ backgroundColor: bgColor }}
                        >
                            <span className="text-xs font-semibold text-text-primary mb-1 line-clamp-1 break-all" title={sector.name}>
                                {sector.name.replace('Nifty ', '')}
                            </span>
                            <GainLossText 
                                value={sector.change_pct} 
                                showArrow={false}
                                className={isPositive ? 'text-gain-green drop-shadow-sm' : 'text-loss-red drop-shadow-sm'} 
                                decimals={1}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
