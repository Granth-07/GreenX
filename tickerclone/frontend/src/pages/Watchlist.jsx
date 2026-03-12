// frontend/src/pages/Watchlist.jsx
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api.js';
import config from '../config/config.js';
import mockLists from '../mock_data/watchlists.json';
import { useScreenerResults } from '../hooks/useScreener.js'; // Hack to get stock data for symbols

import WatchlistHeader from '../components/watchlist/WatchlistHeader.jsx';
import WatchlistTable from '../components/watchlist/WatchlistTable.jsx';
import SearchBar from '../components/shared/SearchBar.jsx';

const getWatchlists = () => config.isDemoMode ? Promise.resolve(mockLists) : api.get('/api/watchlist');

export default function Watchlist() {
    const { data: lists, isLoading: loadingLists } = useQuery({ 
        queryKey: ['watchlists'], 
        queryFn: getWatchlists 
    });

    const defaultList = lists?.[0]?.id || '1';
    const [activeListId, setActiveListId] = useState(defaultList);
    const [search, setSearch] = useState('');

    const activeList = lists?.find(l => l.id === activeListId) || lists?.[0];

    // In demo mode, fetch all mock stocks so we can filter them by our watchlist symbols
    const { data: allStocks, isLoading: loadingStocks } = useScreenerResults({ page: 1, limit: 100 });
    
    // Filter stocks to only those in the active watchlist
    const watchlistStocks = allStocks?.data?.filter(stock => 
        activeList?.symbols.includes(stock.symbol)
    ) || [];

    // Further filter by local search if any
    const displayStocks = search.trim() 
        ? watchlistStocks.filter(s => 
            s.symbol.toLowerCase().includes(search.toLowerCase()) || 
            s.name.toLowerCase().includes(search.toLowerCase())
          )
        : watchlistStocks;

    const isLoading = loadingLists || loadingStocks;

    const handleRemove = (symbol) => {
        console.log(`Removing ${symbol} from list ${activeListId}`);
        // In real app: call API, then invalidate query
    };

    return (
        <div className="max-w-7xl mx-auto pb-12">
            <WatchlistHeader 
                activeList={activeListId} 
                lists={lists || []} 
                onChangeList={setActiveListId}
                onAddStock={() => document.getElementById('watchlist-search')?.focus()}
            />

            <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="w-full md:w-80">
                    <SearchBar 
                        id="watchlist-search"
                        value={search} 
                        onChange={setSearch} 
                        placeholder={`Search ${activeList?.name || 'Watchlist'}...`} 
                    />
                </div>
                <div className="text-sm text-text-muted flex items-center gap-4">
                    <span><strong className="text-text-primary">{watchlistStocks.length}</strong> items</span>
                    <span>Sort: <strong className="text-text-primary cursor-pointer hover:text-accent-blue">Symbol A-Z</strong></span>
                </div>
            </div>

            <WatchlistTable 
                stocks={displayStocks} 
                loading={isLoading} 
                onRemove={handleRemove} 
            />
        </div>
    );
}
