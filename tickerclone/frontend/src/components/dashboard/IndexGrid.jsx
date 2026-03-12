// frontend/src/components/dashboard/IndexGrid.jsx
import IndexCard from './IndexCard.jsx';
import { useMarketIndices } from '../../hooks/useMarket.js';

export default function IndexGrid() {
    const { data: indices, isLoading } = useMarketIndices();

    if (isLoading) {
        return (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {Array(4).fill(0).map((_, i) => <IndexCard key={i} loading={true} />)}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {(indices || []).slice(0, 4).map(idx => (
                <IndexCard key={idx.symbol} index={idx} />
            ))}
        </div>
    );
}
