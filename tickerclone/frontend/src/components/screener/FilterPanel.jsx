// frontend/src/components/screener/FilterPanel.jsx
import { Search } from 'lucide-react';
import { useState, useMemo } from 'react';
import { useScreenerStore } from '../../store/screenerStore.js';
import FilterRow from './FilterRow.jsx';
import FilterGroup from './FilterGroup.jsx';
import Input from '../shared/Input.jsx';

export default function FilterPanel({ filterDefs = [] }) {
    const { filters, setFilter, removeFilter } = useScreenerStore();
    const [search, setSearch] = useState('');

    // Active filters
    const activeDefs = useMemo(() => {
        return filters.map(f => ({
            filter: f,
            def: filterDefs.find(d => d.id === f.id)
        })).filter(x => x.def);
    }, [filters, filterDefs]);

    // Categories for adding filters
    const filteredDefs = useMemo(() => {
        if (!search) return filterDefs;
        const lower = search.toLowerCase();
        return filterDefs.filter(d => 
            d.name.toLowerCase().includes(lower) || 
            (d.category || '').toLowerCase().includes(lower)
        );
    }, [filterDefs, search]);

    const grouped = useMemo(() => {
        const groups = {};
        for (const def of filteredDefs) {
            const cat = def.category || 'Other';
            if (!groups[cat]) groups[cat] = [];
            groups[cat].push(def);
        }
        return groups;
    }, [filteredDefs]);

    const handleAdd = (def) => {
        if (filters.some(f => f.id === def.id)) return;
        const newFilter = { id: def.id, type: def.type };
        if (def.type === 'range') {
            newFilter.min = def.min;
            newFilter.max = def.max;
        } else if (def.type === 'select') {
            newFilter.values = [];
        }
        setFilter(newFilter);
    };

    return (
        <div className="flex flex-col h-full bg-bg-surface border border-border-color rounded-xl overflow-hidden shadow-sm">
            {/* Active Filters Section */}
            {activeDefs.length > 0 && (
                <div className="p-4 border-b border-border-color bg-bg-surface flex-shrink-0">
                    <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">Active Filters</h3>
                    <div className="space-y-1">
                        {activeDefs.map(({ filter, def }) => (
                            <FilterRow 
                                key={filter.id} 
                                filter={filter} 
                                def={def} 
                                onUpdate={setFilter} 
                                onRemove={removeFilter} 
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* Add Filters Section */}
            <div className="p-4 flex flex-col flex-1 overflow-hidden">
                <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">Add Filters</h3>
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-2.5 text-text-muted" size={14} />
                    <Input 
                        placeholder="Search filters..." 
                        value={search} 
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9 h-9 text-xs"
                    />
                </div>
                
                <div className="flex-1 overflow-y-auto pr-1">
                    {Object.entries(grouped).map(([cat, defs]) => (
                        <FilterGroup key={cat} name={cat} filters={defs} onAddFilter={handleAdd} />
                    ))}
                    {Object.keys(grouped).length === 0 && (
                        <p className="text-xs text-text-muted text-center py-4">No filters found</p>
                    )}
                </div>
            </div>
        </div>
    );
}
