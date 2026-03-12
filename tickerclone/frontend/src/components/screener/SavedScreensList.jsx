// frontend/src/components/screener/SavedScreensList.jsx
import { useQuery } from '@tanstack/react-query';
import api from '../../services/api.js';
import config from '../../config/config.js';
import mockSaved from '../../mock_data/saved_screens.json';
import SavedScreenCard from './SavedScreenCard.jsx';
import { useScreenerStore } from '../../store/screenerStore.js';
import { useScreenerFilters } from '../../hooks/useScreener.js';
import { CardSkeleton } from '../shared/Skeleton.jsx';

const getSaved = () => config.isDemoMode ? Promise.resolve(mockSaved) : api.get('/api/screener/saved');

export default function SavedScreensList() {
    const { data: screens, isLoading } = useQuery({ queryKey: ['screener', 'saved'], queryFn: getSaved });
    const { data: filterDefs } = useScreenerFilters();
    const { setFilter, clearFilters, setSort } = useScreenerStore();

    const handleRun = (screen) => {
        clearFilters();
        screen.filters?.forEach(f => setFilter(f));
        if (screen.sort_by) setSort(screen.sort_by, screen.sort_dir || 'desc');
        // scroll to top usually handled by setting page=1 which is done in clearFilters
    };

    const handleDelete = (id) => {
        // In real app, call API then invalidate query
        console.log('Delete screen', id);
    };

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {Array(4).fill(0).map((_, i) => <CardSkeleton key={i} lines={2} />)}
            </div>
        );
    }

    if (!screens || screens.length === 0) {
        return (
            <div className="card text-center py-12">
                <p className="text-text-muted">You haven't saved any screens yet.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {screens.map(screen => (
                <SavedScreenCard 
                    key={screen.id} 
                    screen={screen} 
                    filterDefs={filterDefs} 
                    onRun={handleRun} 
                    onDelete={handleDelete} 
                />
            ))}
        </div>
    );
}
