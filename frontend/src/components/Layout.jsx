import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Mic, Home, BookOpen, BarChart2, Settings, Menu, X, User } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Layout({ children }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { to: '/', icon: Home, label: 'Home' },
        { to: '/learn', icon: Mic, label: 'Learn' },
        { to: '/conversation', icon: Mic, label: 'Conversation' },
        { to: '/vocabulary', icon: BookOpen, label: 'Vocabulary' }, // Placeholder for now
        { to: '/progress', icon: BarChart2, label: 'Progress' },
        { to: '/settings', icon: Settings, label: 'Settings' },
    ];

    const NavItem = ({ to, icon: Icon, label }) => {
        const active = location.pathname === to;
        return (
            <Link
                to={to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                    active
                        ? "text-primary-950 shadow-md bg-primary-300/50"
                        : "text-primary-700 hover:text-primary-900 hover:bg-primary-200/50"
                )}
            >
                <Icon size={20} className={cn("transition-colors relative z-10", active ? "text-primary-900" : "text-primary-500 group-hover:text-primary-700")} />
                <span className="font-medium relative z-10">{label}</span>
                {active && (
                    <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-gradient-to-r from-primary-400/20 to-secondary-400/20"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    />
                )}
            </Link>
        );
    };

    return (
        <div className="min-h-screen bg-background text-primary-500 font-sans selection:bg-primary-500/30">
            {/* Mobile Header */}
            <div className="lg:hidden flex items-center justify-between p-4 border-b border-primary-400/40 bg-background/80 backdrop-blur-md sticky top-0 z-50">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary-800 rounded-lg flex items-center justify-center shadow-lg">
                        <Mic className="text-primary-50" size={20} />
                    </div>
                    <span className="font-display font-bold text-lg text-primary-900 uppercase tracking-widest">LinguaVoice</span>
                </div>
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 text-primary-800 hover:bg-primary-300/50 rounded-lg transition-colors"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Sidebar (Desktop) */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-40 w-64 bg-surface/95 backdrop-blur-xl border-r border-primary-400/40 shadow-xl transform transition-transform duration-300 lg:translate-x-0",
                isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-700 to-primary-900 rounded-xl flex items-center justify-center shadow-lg shadow-primary-900/40 ring-1 ring-primary-900/20">
                            <Mic className="text-white" size={24} />
                        </div>
                        <span className="font-display font-bold text-2xl tracking-tighter text-primary-950">
                            LinguaVoice
                        </span>
                    </div>

                    <nav className="space-y-2">
                        {navItems.map((item) => (
                            <NavItem key={item.to} {...item} />
                        ))}
                    </nav>
                </div>

                {/* User Profile Snippet (Bottom of Sidebar) */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-primary-400/40 bg-primary-950/5 backdrop-blur-sm">
                    <div className="flex items-center gap-3 px-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-700 to-secondary-700 flex-shrink-0 border border-primary-600 shadow-sm flex items-center justify-center text-primary-100">
                            <User size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-primary-900 truncate">User Name</p>
                            <p className="text-xs text-primary-700/70 truncate uppercase tracking-tighter font-semibold">Beginner • Lvl 1</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className={cn(
                "lg:ml-64 min-h-screen transition-all duration-300 vintage-photo",
                isMobileMenuOpen ? "blur-sm lg:blur-none" : ""
            )}>
                <div className="container mx-auto p-6 md:p-8 lg:p-12 relative z-10">
                    {children}
                </div>
            </main>
        </div>
    );
}
