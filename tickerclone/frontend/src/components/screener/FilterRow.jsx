// frontend/src/components/screener/FilterRow.jsx
import { X } from 'lucide-react';
import RangeSlider from '../shared/RangeSlider.jsx';
import Select from '../shared/Select.jsx';
import { formatCompact } from '../../utils/formatters.js';

export default function FilterRow({ filter, def, onUpdate, onRemove }) {
    if (!def) return null;

    const renderInput = () => {
        if (def.type === 'range') {
            const formatVal = (v) => def.unit === 'Cr' ? `₹${formatCompact(v, '')}Cr` : `${v}${def.unit || ''}`;
            const val = [
                filter.min !== null ? filter.min : def.min,
                filter.max !== null ? filter.max : def.max
            ];
            return (
                <div className="px-2">
                    <RangeSlider
                        min={def.min}
                        max={def.max}
                        value={val}
                        step={def.step || 1}
                        onChange={(newVal) => {
                            onUpdate({ ...filter, min: newVal[0], max: newVal[1] });
                        }}
                        formatLabel={formatVal}
                    />
                </div>
            );
        }

        if (def.type === 'select') {
            return (
                <Select
                    value={filter.values?.[0] || ''}
                    onChange={(e) => onUpdate({ ...filter, values: [e.target.value] })}
                    options={[{ label: 'Any', value: '' }, ...def.options.map(o => ({ label: o, value: o }))]}
                    className="mt-2"
                />
            );
        }

        return null; // fallback
    };

    return (
        <div className="py-4 border-b border-border-color last:border-0 relative group">
            <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-text-primary">{def.name}</label>
                <button 
                    onClick={() => onRemove(filter.id)}
                    className="text-text-muted hover:text-loss-red transition-colors opacity-0 group-hover:opacity-100 p-1"
                    title="Remove filter"
                >
                    <X size={14} />
                </button>
            </div>
            {renderInput()}
        </div>
    );
}
