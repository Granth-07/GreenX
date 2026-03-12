// frontend/src/pages/StockScreener.jsx
import { useState } from 'react';
import { Filter, Save, SlidersHorizontal } from 'lucide-react';
import { useScreenerFilters, useScreenerResults } from '../hooks/useScreener.js';
import { useScreenerStore } from '../store/screenerStore.js';
import FilterPanel from '../components/screener/FilterPanel.jsx';
import FilterDrawer from '../components/screener/FilterDrawer.jsx';
import ScreenerTable from '../components/screener/ScreenerTable.jsx';
import FilterChip from '../components/screener/FilterChip.jsx';
import ColumnSelector from '../components/screener/ColumnSelector.jsx';
import ExportButton from '../components/screener/ExportButton.jsx';
import SaveScreenModal from '../components/screener/SaveScreenModal.jsx';
import SavedScreensList from '../components/screener/SavedScreensList.jsx';
import Tabs from '../components/shared/Tabs.jsx';
import Pagination from '../components/shared/Pagination.jsx';
import Button from '../components/shared/Button.jsx';

export default function StockScreener() {
    const [view, setView] = useState('screener'); // screener | saved
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [saveOpen, setSaveOpen] = useState(false);

    const { data: filtersDef } = useScreenerFilters();
    const { data: results, isLoading: loadingResults } = useScreenerResults();
    
    const { filters, removeFilter, clearFilters, page, setPage, visibleColumns } = useScreenerStore();

    const stocks = results?.data || results || [];
    const total = results?.meta?.total || stocks.length;
    const totalPages = Math.ceil(total / 50);

    const tabs = [
        { id: 'screener', label: 'Screener' },
        { id: 'saved', label: 'Saved Screens' }
    ];

    return (
        <div className="max-w-7xl mx-auto pb-12 overflow-x-hidden flex flex-col h-[calc(100vh-64px)]">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0 py-6">
                <div>
                    <h1 className="text-2xl font-bold text-text-primary">Stock Screener</h1>
                    <p className="text-text-muted text-sm mt-1">Filter 4,600+ NSE/BSE stocks with 200+ parameters</p>
                </div>
                {view === 'screener' && (
                    <div className="flex flex-wrap items-center gap-2">
                        <Button 
                            variant="secondary" 
                            className="lg:hidden h-9 px-3 gap-2"
                            onClick={() => setDrawerOpen(true)}
                        >
                            <SlidersHorizontal size={16} /> Filters
                        </Button>
                        <ColumnSelector />
                        <ExportButton data={stocks} visibleColumns={visibleColumns} />
                        <Button 
                            className="h-9 px-4 gap-2" 
                            onClick={() => setSaveOpen(true)}
                            disabled={filters.length === 0}
                        >
                            <Save size={16} /> <span className="hidden sm:inline">Save Screen</span>
                        </Button>
                    </div>
                )}
            </div>

            <div className="mb-4 shrink-0">
                <Tabs tabs={tabs} active={view} onChange={setView} />
            </div>

            {view === 'saved' ? (
                <div className="flex-1 overflow-y-auto min-h-[400px]">
                    <SavedScreensList />
                </div>
            ) : (
                <div className="flex-1 flex gap-6 min-h-0">
                    {/* Left: Filter Panel (Desktop Only) */}
                    <div className="hidden lg:block w-72 shrink-0 h-full">
                        <FilterPanel filterDefs={filtersDef || []} />
                    </div>

                    {/* Right: Results Area */}
                    <div className="flex-1 flex flex-col min-w-0 h-full">
                        {/* Active Filters Bar */}
                        <div className="flex flex-wrap items-center gap-2 mb-4 shrink-0">
                            {filters.length === 0 ? (
                                <p className="text-sm text-text-muted flex items-center gap-2">
                                    <Filter size={14} /> Showing all stocks. Add filters to refine.
                                </p>
                            ) : (
                                <>
                                    {filters.map(f => {
                                        const def = filtersDef?.find(d => d.id === f.id);
                                        return (
                                            <FilterChip 
                                                key={f.id} 
                                                label={def?.name || f.id} 
                                                onRemove={() => removeFilter(f.id)} 
                                            />
                                        );
                                    })}
                                    <button 
                                        onClick={clearFilters}
                                        className="text-xs font-semibold text-text-muted hover:text-text-primary transition-colors ml-2"
                                    >
                                        Clear All
                                    </button>
                                </>
                            )}
                            <div className="ml-auto text-sm text-text-secondary bg-bg-surface px-3 py-1 rounded-full border border-border-color shrink-0 shadow-sm">
                                <strong className="text-text-primary">{total.toLocaleString('en-IN')}</strong> results
                            </div>
                        </div>

                        {/* Table */}
                        <div className="flex-1 overflow-hidden min-h-[400px]">
                            <ScreenerTable stocks={stocks} isLoading={loadingResults} />
                        </div>
                        
                        {/* Pagination */}
                        <div className="pt-4 pb-2 shrink-0 flex justify-center border-t border-border-color mt-4">
                            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
                        </div>
                    </div>
                </div>
            )}

            {/* Modals & Drawers */}
            <FilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
            <SaveScreenModal open={saveOpen} onClose={() => setSaveOpen(false)} />
        </div>
    );
}
