// frontend/src/components/screener/FilterGroup.jsx
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function FilterGroup({ name, filters, onAddFilter }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="border-b border-border-color last:border-0">
            <button 
                className="w-full flex items-center justify-between font-medium text-sm text-text-primary py-3 px-1 hover:text-accent-blue transition-colors"
                onClick={() => setExpanded(!expanded)}
            >
                {name}
                {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </button>
            {expanded && (
                <div className="pb-3 pl-2 space-y-1">
                    {filters.map(def => (
                        <button
                            key={def.id}
                            onClick={() => onAddFilter(def)}
                            className="w-full text-left text-xs text-text-secondary hover:text-text-primary hover:bg-bg-elevated py-1.5 px-3 rounded-md transition-colors"
                        >
                            {def.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
