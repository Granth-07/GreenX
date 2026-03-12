// frontend/src/components/watchlist/WatchlistHeader.jsx
import { Plus, Settings, MoreHorizontal } from 'lucide-react';
import Button from '../shared/Button.jsx';
import Select from '../shared/Select.jsx';

export default function WatchlistHeader({ activeList, lists = [], onChangeList, onAddStock }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-border-color">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-text-primary">Watchlists</h1>
                <div className="w-48">
                    <Select 
                        value={activeList}
                        onChange={(e) => onChangeList(e.target.value)}
                        options={lists.map(l => ({ label: l.name, value: l.id }))}
                        className="h-9 text-sm font-semibold bg-bg-surface border-transparent"
                    />
                </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <Button className="h-9 px-4 gap-2" onClick={onAddStock}>
                    <Plus size={16} /> Add 
                </Button>
                <Button variant="secondary" className="h-9 px-3 gap-2 hidden sm:flex">
                    <Settings size={16} /> Manage
                </Button>
                <button className="btn-icon">
                    <MoreHorizontal size={18} />
                </button>
            </div>
        </div>
    );
}
