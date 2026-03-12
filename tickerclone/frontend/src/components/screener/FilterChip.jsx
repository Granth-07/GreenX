// frontend/src/components/screener/FilterChip.jsx
import { X } from 'lucide-react';

export default function FilterChip({ label, onRemove }) {
    return (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-blue/10 border border-accent-blue/20 rounded-full text-xs font-medium text-accent-blue">
            <span>{label}</span>
            <button 
                onClick={onRemove} 
                className="hover:bg-accent-blue/20 rounded-full p-0.5 transition-colors focus:outline-none"
                aria-label="Remove filter"
            >
                <X size={12} />
            </button>
        </div>
    );
}
