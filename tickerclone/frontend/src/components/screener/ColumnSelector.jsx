// frontend/src/components/screener/ColumnSelector.jsx
import { useState, useRef, useEffect } from 'react';
import { Columns, Check } from 'lucide-react';
import { useScreenerStore } from '../../store/screenerStore.js';
import { ALL_COLUMNS, DEFAULT_COLUMNS } from '../../utils/screenerHelpers.js';

export default function ColumnSelector() {
    const { visibleColumns, setColumns } = useScreenerStore();
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        };
        if (open) document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [open]);

    const toggleColumn = (key) => {
        if (key === 'name' || key === 'cmp') return; // mandatory cols
        
        let newCols;
        if (visibleColumns.includes(key)) {
            newCols = visibleColumns.filter(c => c !== key);
        } else {
            // Keep original order from ALL_COLUMNS
            newCols = ALL_COLUMNS
                .filter(c => visibleColumns.includes(c.key) || c.key === key)
                .map(c => c.key);
        }
        setColumns(newCols);
    };

    return (
        <div ref={ref} className="relative inline-block text-left">
            <button 
                className="btn-secondary h-9 px-3 gap-2"
                onClick={() => setOpen(!open)}
            >
                <Columns size={16} />
                <span className="hidden sm:inline text-xs font-semibold">Columns</span>
            </button>
            
            {open && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-bg-elevated shadow-2xl border border-border-color z-50">
                    <div className="p-3 border-b border-border-color flex justify-between items-center">
                        <span className="text-sm font-semibold text-text-primary">Edit Columns</span>
                        <button 
                            className="text-xs text-accent-blue hover:text-blue-400 font-medium"
                            onClick={() => setColumns(DEFAULT_COLUMNS)}
                        >
                            Reset
                        </button>
                    </div>
                    <div className="py-2 max-h-64 overflow-y-auto">
                        {ALL_COLUMNS.map(col => {
                            const isMandatory = col.key === 'name' || col.key === 'cmp';
                            const isVisible = visibleColumns.includes(col.key);
                            return (
                                <button
                                    key={col.key}
                                    className="w-full flex items-center justify-between px-4 py-2 hover:bg-bg-surface transition-colors"
                                    onClick={() => toggleColumn(col.key)}
                                    disabled={isMandatory}
                                >
                                    <span className={`text-sm ${isMandatory ? 'text-text-muted' : 'text-text-primary'}`}>
                                        {col.label}
                                    </span>
                                    {isVisible && <Check size={16} className="text-accent-blue" />}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
