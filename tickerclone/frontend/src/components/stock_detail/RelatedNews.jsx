// frontend/src/components/stock_detail/RelatedNews.jsx
import { useQuery } from '@tanstack/react-query';
import api from '../../services/api.js';
import config from '../../config/config.js';
import NewsCard from '../dashboard/NewsCard.jsx';
import mockNews from '../../mock_data/stock_news.json';

// In a real app, we'd pass the symbol to the API
const getNews = async (symbol) => {
    if (config.isDemoMode) {
        // Filter mock news to only show related ones, or fallback to general if none
        const related = mockNews.filter(n => n.related_symbols?.includes(symbol));
        return related.length > 0 ? related : mockNews.slice(0, 5); 
    }
    return api.get(`/api/market/news?symbol=${symbol}`);
};

export default function RelatedNews({ symbol, limit = 4 }) {
    const { data: news, isLoading } = useQuery({ 
        queryKey: ['news', symbol], 
        queryFn: () => getNews(symbol),
        enabled: !!symbol
    });

    if (isLoading) return <div className="card skeleton h-96" />;

    return (
        <div className="card p-0 flex flex-col h-full">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider p-4 border-b border-border-color">Related News & Insights</h2>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {(news || []).slice(0, limit).map(article => (
                    <NewsCard key={article.id} article={article} />
                ))}
            </div>
            <div className="p-3 border-t border-border-color mt-auto text-center">
                <button className="text-xs text-accent-blue hover:text-blue-400 font-medium">Read More News →</button>
            </div>
        </div>
    );
}
