// frontend/src/components/layout/PageWrapper.jsx
import { useState, useEffect } from 'react';
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';

export default function PageWrapper({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Close sidebar on route change if mobile
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setSidebarOpen(false); // Reset mobile state when moving to desktop
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="min-h-screen bg-bg-base text-text-primary flex">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            
            <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 lg:pl-64">
                <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
                
                <main className="flex-1 overflow-x-hidden pt-16 px-4 sm:px-6 lg:px-8">
                    {/* The nested routes (Dashboard, Screener, etc.) will render here via Outlet in App.jsx */}
                    {children}
                </main>
            </div>
        </div>
    );
}
