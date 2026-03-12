// frontend/src/pages/Dashboard.jsx
import IndexGrid from '../components/dashboard/IndexGrid.jsx';
import MMIGauge from '../components/dashboard/MMIGauge.jsx';
import MMIHistory from '../components/dashboard/MMIHistory.jsx';
import TopMoversTable from '../components/dashboard/TopMoversTable.jsx';
import SectorHeatmap from '../components/dashboard/SectorHeatmap.jsx';
import FIIDIIBar from '../components/dashboard/FIIDIIBar.jsx';
import FiftyTwoWeekFeed from '../components/dashboard/FiftyTwoWeekFeed.jsx';
import NewsFeed from '../components/dashboard/NewsFeed.jsx';
import CuratedScreensList from '../components/dashboard/CuratedScreensList.jsx';
import { useMMI } from '../hooks/useMarket.js';

export default function Dashboard() {
    const { data: mmi } = useMMI();

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-12">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-text-primary">Market Overview</h1>
                    <p className="text-text-muted text-sm mt-1">Live data mimicking NSE/BSE feeds</p>
                </div>
            </div>

            {/* Row 1: Index Cards */}
            <section aria-label="Market Indices">
                <IndexGrid />
            </section>

            {/* Row 2: Main Data (MMI, Heatmap, Movers) */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6" aria-label="Market Data">
                {/* Left Col (4) - MMI */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <div className="card flex-1">
                        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-2">Market Mood Index</h2>
                        <MMIGauge />
                        <MMIHistory data={mmi?.history} />
                    </div>
                </div>

                {/* Mid Col (4) - Sector Heatmap */}
                <div className="lg:col-span-4 flex flex-col h-full min-h-[400px]">
                    <SectorHeatmap />
                </div>

                {/* Right Col (4) - Top Movers */}
                <div className="lg:col-span-4 flex flex-col h-full min-h-[400px]">
                    <TopMoversTable exchange="NSE" />
                </div>
            </section>

            {/* Row 3: FII/DII, 52W, Curated Screens, News */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6" aria-label="Secondary Market Data">
                {/* News & Screens (4) */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <div className="h-64"><CuratedScreensList /></div>
                    <div className="flex-1"><NewsFeed limit={4} /></div>
                </div>

                {/* Center (4) - FII/DII Bar Chart */}
                <div className="lg:col-span-4 flex">
                    <div className="w-full"><FIIDIIBar /></div>
                </div>

                {/* Right (4) - 52W Highs/Lows Feed */}
                <div className="lg:col-span-4 flex flex-col">
                    <FiftyTwoWeekFeed />
                </div>
            </section>
        </div>
    );
}
