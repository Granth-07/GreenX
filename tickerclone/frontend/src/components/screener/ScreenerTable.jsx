// frontend/src/components/screener/ScreenerTable.jsx
import { useScreenerStore } from '../../store/screenerStore.js';
import { ALL_COLUMNS } from '../../utils/screenerHelpers.js';
import ScreenerTableRow from './ScreenerTableRow.jsx';
import SortIcon from '../shared/SortIcon.jsx';
import { TableSkeleton } from '../shared/Skeleton.jsx';
import EmptyState from '../shared/EmptyState.jsx';

export default function ScreenerTable({ stocks, isLoading }) {
    const { visibleColumns, sortBy, sortDir, setSort } = useScreenerStore();

    const handleSort = (field) => {
        if (sortBy === field) {
            setSort(field, sortDir === 'desc' ? 'asc' : 'desc');
        } else {
            setSort(field, 'desc');
        }
    };

    const columns = ALL_COLUMNS.filter(c => visibleColumns.includes(c.key));

    if (!isLoading && (!stocks || stocks.length === 0)) {
        return (
            <div className="card p-0">
                <EmptyState 
                    title="No stocks found" 
                    description="Try adjusting your filters to broaden your search." 
                />
            </div>
        );
    }

    return (
        <div className="card p-0 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <table className="data-table w-full relative">
                    <thead>
                        <tr>
                            {columns.map(col => (
                                <th 
                                    key={col.key}
                                    onClick={() => handleSort(col.key)}
                                    className="cursor-pointer hover:bg-bg-elevated transition-colors min-w-[100px] whitespace-nowrap group sticky top-0 bg-bg-surface z-10"
                                >
                                    <div className="flex items-center gap-1.5">
                                        {col.label}
                                        <SortIcon 
                                            field={col.key} 
                                            sortBy={sortBy} 
                                            sortDir={sortDir} 
                                            className="opacity-0 group-hover:opacity-100 data-[active=true]:opacity-100 transition-opacity"
                                            data-active={sortBy === col.key}
                                        />
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    {isLoading ? (
                        <TableSkeleton rows={10} cols={columns.length} />
                    ) : (
                        <tbody>
                            {stocks.map(stock => (
                                <ScreenerTableRow 
                                    key={stock.symbol} 
                                    stock={stock} 
                                    visibleColumns={visibleColumns} 
                                />
                            ))}
                        </tbody>
                    )}
                </table>
            </div>
        </div>
    );
}
