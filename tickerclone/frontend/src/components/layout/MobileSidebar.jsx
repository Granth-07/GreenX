// frontend/src/components/layout/MobileSidebar.jsx
// Mobile slide-in sidebar (hamburger menu variant)
import { X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useUIStore } from '../../store/uiStore.js';

const NAV = [
    { to: '/', label: 'Dashboard' },
    { to: '/screener', label: 'Stock Screener' },
    { to: '/mf', label: 'MF Screener' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/watchlist', label: 'Watchlist' },
    { to: '/compare', label: 'Compare' },
];

export default function MobileSidebar() {
    const { mobileSidebarOpen, setMobileSidebar } = useUIStore();
    if (!mobileSidebarOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex md:hidden">
            <div className="absolute inset-0 bg-black/60" onClick={() => setMobileSidebar(false)} />
            <aside className="relative w-64 bg-bg-surface flex flex-col py-4 px-2 z-10">
                <div className="flex items-center justify-between px-2 mb-6">
                    <span className="text-lg font-bold text-accent-blue">TickerClone</span>
                    <button onClick={() => setMobileSidebar(false)} className="btn-icon"><X size={18} /></button>
                </div>
                <nav className="space-y-0.5">
                    {NAV.map(({ to, label }) => (
                        <NavLink key={to} to={to} end={to === '/'} onClick={() => setMobileSidebar(false)}
                            className={({ isActive }) => `block px-3 py-2.5 rounded-lg text-sm transition-colors ${isActive ? 'bg-accent-blue/10 text-accent-blue font-medium' : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'}`}>
                            {label}
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </div>
    );
}
