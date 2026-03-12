// frontend/src/components/screener/SavedScreenCard.jsx
import { Trash2, Play } from 'lucide-react';
import { summarizeFilters } from '../../utils/screenerHelpers.js';
import { formatDistanceToNow, parseISO } from 'date-fns';

export default function SavedScreenCard({ screen, filterDefs, onRun, onDelete }) {
    const summary = filterDefs?.length ? summarizeFilters(screen.filters, filterDefs) : `${screen.filters.length} filters`;
    
    return (
        <div className="card p-4 flex flex-col h-full hover:border-accent-blue/50 transition-colors group">
            <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-text-primary text-[15px] group-hover:text-accent-blue transition-colors line-clamp-1">{screen.name}</h3>
                <button 
                    onClick={() => onDelete(screen.id)}
                    className="text-text-muted hover:text-loss-red p-1 rounded transition-colors focus:outline-none"
                    title="Delete screen"
                >
                    <Trash2 size={16} />
                </button>
            </div>
            
            <p className="text-xs text-text-muted mb-4 line-clamp-2 leading-relaxed flex-1">
                {screen.description || summary}
            </p>

            <div className="flex items-center justify-between mt-auto pt-3 border-t border-border-color">
                <span className="text-[10px] uppercase font-semibold text-text-secondary tracking-wider">
                    {formatDistanceToNow(parseISO(screen.updated_at), { addSuffix: true })}
                </span>
                <button 
                    onClick={() => onRun(screen)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-accent-blue hover:text-blue-400 transition-colors focus:outline-none"
                >
                    <Play size={12} className="fill-current" /> RUN
                </button>
            </div>
        </div>
    );
}
