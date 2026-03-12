// frontend/src/pages/StockDetail.jsx
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { useStockQuote } from '../hooks/useMarket.js';
import { useHistoricalData } from '../hooks/useMarket.js';

import StockHeader from '../components/stock_detail/StockHeader.jsx';
import FundamentalsWidget from '../components/stock_detail/FundamentalsWidget.jsx';
import PeersTable from '../components/stock_detail/PeersTable.jsx';
import FinancialsWidget from '../components/stock_detail/FinancialsWidget.jsx';
import ShareholdingWidget from '../components/stock_detail/ShareholdingWidget.jsx';
import RelatedNews from '../components/stock_detail/RelatedNews.jsx';
import PriceChart from '../components/charts/PriceChart.jsx';
import PriceChartToolbar from '../components/charts/PriceChartToolbar.jsx';
import VolumeChart from '../components/charts/VolumeChart.jsx';
import ErrorState from '../components/shared/ErrorState.jsx';

export default function StockDetail() {
    const { symbol } = useParams();
    const [timeRange, setTimeRange] = useState('1Y');
    const [isFullscreen, setIsFullscreen] = useState(false);

    const { data: stock, isLoading: loadingStock, error: stockError, refetch } = useStockQuote(symbol);
    const { data: history, isLoading: loadingHistory } = useHistoricalData(symbol, timeRange);

    if (stockError) {
        return <ErrorState message="Failed to load stock details." onRetry={refetch} className="mt-12" />;
    }

    if (loadingStock && !stock) {
        return (
            <div className="max-w-7xl mx-auto space-y-6 pb-12">
                <div className="h-48 skeleton rounded-xl" />
                <div className="h-[500px] skeleton rounded-xl" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto space-y-6 pb-12 pt-4">
            <StockHeader stock={stock} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column (Chart + Fundamentals + Peers + Financials) */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                    
                    {/* Main Chart Card */}
                    <div className={`card p-0 flex flex-col ${isFullscreen ? 'fixed inset-4 z-50 bg-bg-base border shadow-2xl overflow-hidden' : 'h-[500px]'}`}>
                        <PriceChartToolbar 
                            timeRange={timeRange} 
                            onChange={setTimeRange} 
                            onFullscreen={() => setIsFullscreen(!isFullscreen)} 
                        />
                        <div className="flex-1 min-h-0 relative">
                            {loadingHistory ? (
                                <div className="absolute inset-0 flex items-center justify-center bg-bg-surface/50 backdrop-blur-sm z-10">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent-blue"></div>
                                </div>
                            ) : null}
                            <PriceChart data={history?.prices} timeRange={timeRange} onTimeRangeChange={setTimeRange} />
                        </div>
                        {history?.volumes && history.volumes.length > 0 && (
                            <div className="shrink-0 h-24 border-t border-border-color">
                                <VolumeChart data={history.volumes} height={96} />
                            </div>
                        )}
                    </div>

                    {/* Financials */}
                    <FinancialsWidget stock={stock} />

                    {/* Peer Comparison */}
                    <PeersTable sector={stock?.sector} currentSymbol={stock?.symbol} />

                </div>

                {/* Right Column (Fundamentals Summary + Shareholding + News) */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <FundamentalsWidget stock={stock} />
                    <ShareholdingWidget data={stock?.shareholding} />
                    <div className="h-[450px]">
                        <RelatedNews symbol={stock?.symbol} />
                    </div>
                </div>
            </div>
        </div>
    );
}
