// frontend/src/components/shared/SortIcon.jsx
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';

export default function SortIcon({ field, sortBy, sortDir, className = '' }) {
    if (sortBy !== field) {
        return <ArrowUpDown size={14} className={`text-text-muted opacity-50 ${className}`} />;
    }
    if (sortDir === 'asc') {
        return <ArrowUp size={14} className={`text-accent-blue ${className}`} />;
    }
    return <ArrowDown size={14} className={`text-accent-blue ${className}`} />;
}
