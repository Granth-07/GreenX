// frontend/src/components/screener/FilterDrawer.jsx
import { X } from 'lucide-react';
import FilterPanel from './FilterPanel.jsx';
import { useScreenerFilters } from '../../hooks/useScreener.js';

/**
 * Mobile slide-over drawer for filters.
 */
export default function FilterDrawer({ open, onClose }) {
    const { data: filters } = useScreenerFilters();

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex lg:hidden">
            <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
                onClick={onClose}
                aria-hidden="true"
            />
            <div className="relative w-full max-w-xs sm:max-w-sm h-full bg-bg-surface shadow-2xl flex flex-col animate-slide-in-left">
                <div className="flex items-center justify-between p-4 border-b border-border-color shrink-0">
                    <h2 className="text-base font-semibold text-text-primary">Filters</h2>
                    <button onClick={onClose} className="btn-icon">
                        <X size={18} />
                    </button>
                </div>
                <div className="flex-1 overflow-hidden h-full">
                    <FilterPanel filterDefs={filters || []} />
                </div>
            </div>
        </div>
    );
}
