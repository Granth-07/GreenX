// frontend/src/components/dashboard/NewsFeed.jsx
import { useQuery } from '@tanstack/react-query';
import api from '../../services/api.js';
import config from '../../config/config.js';
import NewsCard from './NewsCard.jsx';
import mockNews from '../../mock_data/stock_news.json';

const getNews = () => config.isDemoMode ? Promise.resolve(mockNews) : api.get('/api/market/news');

export default function NewsFeed({ limit = 5 }) {
    const { data: news, isLoading } = useQuery({ queryKey: ['market', 'news'], queryFn: getNews });

    if (isLoading) return <div className="card skeleton h-96" />;

    return (
        <div className="card p-0 flex flex-col h-full">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider p-4 border-b border-border-color">Latest Market News</h2>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {(news || []).slice(0, limit).map(article => (
                    <NewsCard key={article.id} article={article} />
                ))}
            </div>
            <div className="p-3 border-t border-border-color mt-auto text-center">
                <a href="#all-news" className="text-xs text-accent-blue hover:text-blue-400 font-medium">View All News →</a>
            </div>
        </div>
    );
}
