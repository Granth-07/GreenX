// frontend/src/components/dashboard/NewsCard.jsx
import { ExternalLink, Clock } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';

export default function NewsCard({ article }) {
    return (
        <a 
            href={article.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-bg-elevated transition-colors border border-transparent hover:border-border-color group"
        >
            {article.image_url && (
                <div className="shrink-0 w-20 h-20 rounded-md overflow-hidden bg-bg-surface hidden sm:block">
                    <img src={article.image_url} alt={article.source} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
            )}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-accent-blue bg-accent-blue/10 px-2 py-0.5 rounded-full">{article.source}</span>
                    <span className="text-xs text-text-muted flex items-center gap-1">
                        <Clock size={12} /> {formatDistanceToNow(parseISO(article.published_at), { addSuffix: true })}
                    </span>
                    {article.related_symbols?.map(sym => (
                        <span key={sym} className="text-[10px] font-mono font-medium text-text-secondary border border-border-color px-1.5 rounded bg-bg-surface">{sym}</span>
                    ))}
                </div>
                <h3 className="text-sm font-semibold text-text-primary line-clamp-2 leading-snug group-hover:text-accent-blue transition-colors">
                    {article.headline}
                </h3>
                <p className="text-xs text-text-muted line-clamp-2 mt-1 leading-relaxed">
                    {article.summary}
                </p>
            </div>
            <ExternalLink size={16} className="text-text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1" />
        </a>
    );
}
