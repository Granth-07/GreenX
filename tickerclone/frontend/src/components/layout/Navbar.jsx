// frontend/src/components/layout/Navbar.jsx
import { Bell, Search, Menu, User, Settings, LogOut } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../shared/SearchBar.jsx';
import SearchDropdown from '../shared/SearchDropdown.jsx';
import { useScreenerResults } from '../../hooks/useScreener.js'; // Hack: Using screener to get global stock list for search

export default function Navbar({ onMenuToggle }) {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [searchFocused, setSearchFocused] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef(null);
    const { data: results, isLoading } = useScreenerResults({ page: 1, limit: 100 }); // Preload some mock data

    // Filter results based on query (mock search implementation)
    const searchResults = searchQuery.trim().length >= 2 ? (results?.data || []).filter(item => 
        item.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 8) : [];

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setProfileOpen(false);
            }
        };
        if (profileOpen) document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [profileOpen]);

    return (
        <header className="fixed top-0 inset-x-0 h-16 bg-bg-surface/80 backdrop-blur-md border-b border-border-color z-40 px-4 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
                <button 
                    onClick={onMenuToggle}
                    className="p-2 -ml-2 text-text-muted hover:text-text-primary hover:bg-bg-elevated rounded-md transition-colors lg:hidden focus:outline-none"
                    aria-label="Toggle Sidebar"
                >
                    <Menu size={20} />
                </button>
                
                {/* Global Search Container */}
                <div className="hidden sm:block relative w-full max-w-md group">
                    <SearchBar 
                        value={searchQuery}
                        onChange={setSearchQuery}
                        onFocus={() => setSearchFocused(true)}
                        placeholder="Search stocks, mutual funds..."
                        className="bg-bg-elevated h-9"
                    />
                    <SearchDropdown 
                        results={searchResults}
                        loading={isLoading && searchQuery.length >= 2}
                        visible={searchFocused && searchQuery.length >= 2}
                        onClose={() => setSearchFocused(false)}
                    />
                </div>
            </div>

            <div className="flex items-center gap-3 md:gap-4 shrink-0">
                <button className="sm:hidden btn-icon">
                    <Search size={18} />
                </button>
                
                <button className="btn-icon relative">
                    <Bell size={18} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-loss-red rounded-full border border-bg-surface"></span>
                </button>
                
                {/* Profile Dropdown */}
                <div className="relative" ref={profileRef}>
                    <button 
                        onClick={() => setProfileOpen(!profileOpen)}
                        className="w-8 h-8 rounded-full bg-accent-blue/10 text-accent-blue font-semibold text-sm flex items-center justify-center hover:bg-accent-blue/20 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
                    >
                        KS
                    </button>
                    
                    {profileOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-bg-elevated border border-border-color rounded-xl shadow-2xl py-1 transform origin-top-right transition-all animate-slide-in-up z-50">
                            <div className="px-4 py-3 border-b border-border-color">
                                <p className="text-sm font-semibold text-text-primary truncate">Kunal Sharma</p>
                                <p className="text-xs text-text-muted truncate">kunal@example.com</p>
                            </div>
                            <div className="py-1">
                                <button className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-surface flex items-center gap-2 transition-colors">
                                    <User size={16} /> Profile
                                </button>
                                <button className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-surface flex items-center gap-2 transition-colors">
                                    <Settings size={16} /> Settings
                                </button>
                            </div>
                            <div className="border-t border-border-color py-1">
                                <button 
                                    className="w-full text-left px-4 py-2 text-sm text-loss-red hover:bg-loss-red/10 flex items-center gap-2 transition-colors"
                                    onClick={() => navigate('/login')}
                                >
                                    <LogOut size={16} /> Sign out
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
