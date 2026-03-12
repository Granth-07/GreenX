// frontend/src/components/shared/Pagination.jsx
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';
import IconButton from './IconButton.jsx';

export default function Pagination({ page, totalPages, onPageChange, className = '' }) {
    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    
    // Simple windowing logic
    let visiblePages = pages;
    if (totalPages > 7) {
        if (page <= 4) visiblePages = [...pages.slice(0, 5), '...', totalPages];
        else if (page >= totalPages - 3) visiblePages = [1, '...', ...pages.slice(totalPages - 5)];
        else visiblePages = [1, '...', page - 1, page, page + 1, '...', totalPages];
    }

    return (
        <div className={clsx('flex items-center justify-center space-x-1', className)}>
            <IconButton
                icon={<ChevronLeft size={16} />}
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
                aria-label="Previous page"
            />
            
            {visiblePages.map((p, i) => (
                p === '...' ? (
                    <span key={`dots-${i}`} className="px-3 py-1 text-text-muted">...</span>
                ) : (
                    <button
                        key={p}
                        onClick={() => onPageChange(p)}
                        className={clsx(
                            'w-8 h-8 rounded-md text-sm font-medium transition-colors',
                            page === p 
                                ? 'bg-accent-blue text-white' 
                                : 'text-text-secondary hover:bg-bg-elevated hover:text-text-primary'
                        )}
                    >
                        {p}
                    </button>
                )
            ))}

            <IconButton
                icon={<ChevronRight size={16} />}
                disabled={page === totalPages}
                onClick={() => onPageChange(page + 1)}
                aria-label="Next page"
            />
        </div>
    );
}
