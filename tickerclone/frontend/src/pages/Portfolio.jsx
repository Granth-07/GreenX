// frontend/src/pages/Portfolio.jsx
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api.js';
import config from '../config/config.js';
import mockPortfolio from '../mock_data/user_portfolio.json';

import PortfolioHeader from '../components/portfolio/PortfolioHeader.jsx';
import HoldingsTable from '../components/portfolio/HoldingsTable.jsx';
import PortfolioAnalytics from '../components/portfolio/PortfolioAnalytics.jsx';
import Tabs from '../components/shared/Tabs.jsx';

const getPortfolio = () => config.isDemoMode ? Promise.resolve(mockPortfolio) : api.get('/api/portfolio');

export default function Portfolio() {
    const [view, setView] = useState('stocks'); // stocks, mf, analytics
    const { data: portfolio, isLoading } = useQuery({ 
        queryKey: ['portfolio'], 
        queryFn: getPortfolio 
    });

    const tabs = [
        { id: 'stocks', label: 'Stocks', count: portfolio?.positions?.length || 0 },
        { id: 'mf', label: 'Mutual Funds', count: portfolio?.mf_positions?.length || 0 },
        { id: 'analytics', label: 'Analytics' }
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-6 pb-12 pt-4">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-text-primary">Portfolio</h1>
                    <p className="text-text-muted text-sm mt-1">Track your investments and performance</p>
                </div>
                <div className="text-right">
                    <button className="btn-primary h-9 px-4 text-sm">Add Transaction</button>
                </div>
            </div>

            <PortfolioHeader summary={portfolio?.summary} loading={isLoading} />

            <div className="mt-8">
                <div className="mb-6">
                    <Tabs tabs={tabs} active={view} onChange={setView} />
                </div>

                {view === 'stocks' && (
                    <HoldingsTable holdings={portfolio?.positions} loading={isLoading} type="stock" />
                )}

                {view === 'mf' && (
                    <HoldingsTable holdings={portfolio?.mf_positions || []} loading={isLoading} type="mf" />
                )}

                {view === 'analytics' && (
                    <PortfolioAnalytics data={portfolio?.summary} />
                )}
            </div>
        </div>
    );
}
