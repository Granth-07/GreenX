// frontend/src/components/layout/Sidebar.jsx
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, PieChart, Star, Activity, DollarSign, Target, Settings, HelpCircle, Briefcase } from 'lucide-react';
import { clsx } from 'clsx';

export default function Sidebar({ isOpen, onClose }) {
    const location = useLocation();

    const mainNav = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Portfolio', path: '/portfolio', icon: PieChart, badge: '5' },
        { name: 'Watchlist', path: '/watchlist', icon: Star },
        { name: 'Screener', path: '/screener', icon: Activity },
    ];

    const assetsNav = [
        { name: 'Stocks', path: '/stocks/RELIANCE', icon: Briefcase }, // Link to a detail page for demo
        { name: 'Mutual Funds', path: '/mf/HDFC-01', icon: DollarSign }, // Link to a detail page for demo
        { name: 'IPOs', path: '/ipos', icon: Target },
    ];

    const bottomNav = [
        { name: 'Settings', path: '/settings', icon: Settings },
        { name: 'Help & Support', path: '/support', icon: HelpCircle },
    ];

    const renderLink = (item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path || 
                        (item.path !== '/' && location.pathname.startsWith(item.path));

        return (
            <NavLink
                key={item.name}
                to={item.path}
                onClick={() => window.innerWidth < 1024 && onClose()} // Close on mobile navigation
                className={clsx(
                    'group flex items-center justify-between px-3 py-2.5 rounded-lg mb-1 transition-colors relative font-medium',
                    isActive 
                        ? 'bg-accent-blue/10 text-accent-blue' 
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                )}
            >
                {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-accent-blue rounded-r-md" />
                )}
                <div className="flex items-center gap-3">
                    <Icon size={18} className={isActive ? 'text-accent-blue' : 'text-text-muted group-hover:text-text-primary transition-colors'} />
                    <span className="text-sm">{item.name}</span>
                </div>
                {item.badge && (
                    <span className="bg-bg-elevated text-text-primary text-[10px] font-bold px-2 py-0.5 rounded-full border border-border-color">
                        {item.badge}
                    </span>
                )}
            </NavLink>
        );
    };

    return (
        <>
            {/* Mobile Backdrop */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar UI */}
            <aside className={clsx(
                'fixed top-0 left-0 bottom-0 w-64 bg-bg-surface border-r border-border-color z-50 flex flex-col transition-transform duration-300 ease-spring lg:translate-x-0',
                isOpen ? 'translate-x-0' : '-translate-x-full'
            )}>
                {/* Logo Area */}
                <div className="h-16 flex items-center justify-center border-b border-border-color px-6 shrink-0">
                    <div className="flex items-center gap-2 w-full">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center shrink-0">
                            <span className="text-white font-bold text-lg leading-none tracking-tighter">TC</span>
                        </div>
                        <span className="font-bold text-lg tracking-tight text-text-primary">TickerClone</span>
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 overflow-y-auto py-6 px-3 custom-scrollbar">
                    <div className="mb-8">
                        {mainNav.map(renderLink)}
                    </div>

                    <div className="mb-8">
                        <h4 className="text-[10px] uppercase font-semibold text-text-muted tracking-wider mb-2 px-3">Discover</h4>
                        {assetsNav.map(renderLink)}
                    </div>
                </div>

                {/* Bottom Links */}
                <div className="p-3 border-t border-border-color shrink-0">
                    {bottomNav.map(renderLink)}
                </div>
            </aside>
        </>
    );
}
