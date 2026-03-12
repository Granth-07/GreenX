// frontend/src/pages/MutualFundDetail.jsx
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api.js';
import config from '../config/config.js';
import mockMfData from '../mock_data/mutual_funds.json';
import { generateFundHistory } from '../utils/screenerHelpers.js';

import MFHeader from '../components/mutual_fund/MFHeader.jsx';
import MFReturnsTable from '../components/mutual_fund/MFReturnsTable.jsx';
import MFPortfolioDetails from '../components/mutual_fund/MFPortfolioDetails.jsx';
import NAVChart from '../components/charts/NAVChart.jsx';
import RollingReturnsChart from '../components/charts/RollingReturnsChart.jsx';
import PriceChartToolbar from '../components/charts/PriceChartToolbar.jsx';
import ErrorState from '../components/shared/ErrorState.jsx';
import Tabs from '../components/shared/Tabs.jsx';

const getMF = (id) => {
    if (config.isDemoMode) {
        const found = mockMfData.find(f => f.id === id);
        return found ? Promise.resolve(found) : Promise.reject(new Error("Fund not found"));
    }
    return api.get(`/api/mf/${id}`);
};

export default function MutualFundDetail() {
    const { id } = useParams();
    const [timeRange, setTimeRange] = useState('3Y');
    const [chartView, setChartView] = useState('nav'); // nav | rolling

    const { data: fund, isLoading, error, refetch } = useQuery({ 
        queryKey: ['mf', id], 
        queryFn: () => getMF(id),
        enabled: !!id
    });

    if (error) {
        return <ErrorState message="Failed to load Mutual Fund details." onRetry={refetch} className="mt-12" />;
    }

    if (isLoading && !fund) {
        return (
            <div className="max-w-7xl mx-auto space-y-6 pb-12 pt-4">
                <div className="h-48 skeleton rounded-xl" />
                <div className="h-[400px] skeleton rounded-xl" />
            </div>
        );
    }

    // Mock history generation based on current NAV
    const historyData = fund ? generateFundHistory(fund.nav, 500) : [];

    const chartTabs = [
        { id: 'nav', label: 'NAV Trend' },
        { id: 'rolling', label: 'Rolling Returns' }
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-6 pb-12 pt-4">
            <MFHeader fund={fund} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Main Left area: Charts and Returns */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                    
                    {/* Chart Card */}
                    <div className="card p-0 flex flex-col h-[450px]">
                        <div className="flex items-center justify-between border-b border-border-color p-2 px-4 bg-bg-surface">
                            <Tabs tabs={chartTabs} active={chartView} onChange={setChartView} />
                            {chartView === 'nav' && (
                                <PriceChartToolbar timeRange={timeRange} onChange={setTimeRange} />
                            )}
                        </div>
                        <div className="flex-1 min-h-0 relative p-4 pl-0">
                            {chartView === 'nav' ? (
                                <NAVChart data={historyData} />
                            ) : (
                                <RollingReturnsChart data={fund?.returns} />
                            )}
                        </div>
                    </div>

                    <MFPortfolioDetails fund={fund} />
                    
                </div>

                {/* Main Right area: Summary / Managers */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <MFReturnsTable returns={fund?.returns} />

                    {/* Manager Card (Inline for brevity) */}
                    <div className="card">
                        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider p-2 mb-4">Fund Management</h2>
                        <div className="flex items-start gap-4 p-2">
                            <div className="w-12 h-12 rounded-full bg-accent-blue/20 flex items-center justify-center text-accent-blue font-bold shrink-0">
                                RK
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-text-primary mb-1">Rajeev Kumar</h3>
                                <p className="text-xs text-text-muted leading-relaxed">Managing this fund since Oct 2018. Over 15 years of experience in equity markets. Previously managed funds at HDFC AMC.</p>
                            </div>
                        </div>
                    </div>

                    {/* Investment Info Info */}
                    <div className="card">
                        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider p-2 mb-4">Investment Info</h2>
                        <div className="space-y-3 px-2">
                            <div className="flex justify-between text-sm py-2 border-b border-border-color/50">
                                <span className="text-text-muted">Exit Load</span>
                                <span className="font-semibold text-text-primary text-right">{fund?.exit_load || '1% within 1 year'}</span>
                            </div>
                            <div className="flex justify-between text-sm py-2 border-b border-border-color/50">
                                <span className="text-text-muted">Launch Date</span>
                                <span className="font-semibold text-text-primary text-right">01 Jan 2013</span>
                            </div>
                            <div className="flex justify-between text-sm py-2">
                                <span className="text-text-muted">Benchmark</span>
                                <span className="font-semibold text-text-primary text-right">NIFTY 500 TRI</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
