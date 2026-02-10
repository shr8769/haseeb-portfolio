'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';
import {
    Search,
    Command,
    Home,
    User,
    Briefcase,
    FileText,
    GraduationCap,
    Mail,
    X,
    CornerDownLeft,
    Hash
} from 'lucide-react';

interface NavItem {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    shortcut?: string;
    action?: () => void;
}

interface CommandBarProps {
    className?: string;
}

export function CommandBar({ className }: CommandBarProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);

    // Navigation items
    const navItems: NavItem[] = useMemo(() => [
        { id: 'home', label: 'Home', icon: Home, shortcut: 'H', action: () => scrollToSection('home') },
        { id: 'about', label: 'About', icon: User, shortcut: 'A', action: () => scrollToSection('about') },
        { id: 'education', label: 'Education', icon: GraduationCap, shortcut: 'E', action: () => scrollToSection('education') },
        { id: 'skills', label: 'Skills', icon: Hash, shortcut: 'S', action: () => scrollToSection('skills') },
        { id: 'projects', label: 'Projects', icon: Briefcase, shortcut: 'P', action: () => scrollToSection('projects') },
        { id: 'achievements', label: 'Achievements', icon: FileText, shortcut: 'C', action: () => scrollToSection('achievements') },
        { id: 'contact', label: 'Contact', icon: Mail, shortcut: 'O', action: () => scrollToSection('contact') },
    ], []);

    const filteredItems = useMemo(() => {
        if (!query.trim()) return navItems;
        const q = query.toLowerCase();
        return navItems.filter(item =>
            item.label.toLowerCase().includes(q) ||
            item.id.toLowerCase().includes(q)
        );
    }, [query, navItems]);

    // Scroll to section
    const scrollToSection = useCallback((sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setIsOpen(false);
        setQuery('');
        setSelectedIndex(0);
    }, []);

    // Keyboard shortcut handler
    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
            if (e.key === 'Escape') {
                setIsOpen(false);
                setQuery('');
                setSelectedIndex(0);
            }
        }
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Reset selection when filtered items change
    useEffect(() => {
        setSelectedIndex(0);
    }, [filteredItems.length]);

    // Handle keyboard navigation
    const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex(prev => (prev + 1) % filteredItems.length);
                break;
            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
                break;
            case 'Enter':
                e.preventDefault();
                if (filteredItems[selectedIndex]?.action) {
                    filteredItems[selectedIndex].action();
                }
                break;
        }
    }, [filteredItems, selectedIndex]);

    return (
        <>
            {/* Floating Search Bar - Collapsed State */}
            <motion.div
                className={cn("fixed bottom-6 left-1/2 -translate-x-1/2 z-50", className)}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
                <button
                    onClick={() => setIsOpen(true)}
                    className={cn(
                        "flex items-center gap-3 px-4 py-2.5",
                        "bg-white/70 dark:bg-zinc-900/70 backdrop-blur-2xl",
                        "border border-zinc-200/50 dark:border-zinc-700/50",
                        "rounded-full shadow-lg shadow-black/5 dark:shadow-black/20",
                        "hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/30",
                        "hover:scale-[1.02] active:scale-[0.98]",
                        "transition-all duration-300",
                        "text-sm text-zinc-500 dark:text-zinc-400",
                        "cursor-pointer"
                    )}
                >
                    <Search className="w-4 h-4" />
                    <span className="hidden sm:inline">
                        Search projects, skills, blog…
                    </span>
                    <span className="sm:hidden">Search...</span>
                    <kbd className={cn(
                        "hidden sm:flex items-center gap-1 px-2 py-0.5",
                        "bg-zinc-100 dark:bg-zinc-800",
                        "text-[10px] font-medium text-zinc-500 dark:text-zinc-400",
                        "rounded-md border border-zinc-200 dark:border-zinc-700"
                    )}>
                        <Command className="w-3 h-3" />
                        <span>K</span>
                    </kbd>
                </button>
            </motion.div>

            {/* Command Palette Modal */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="fixed inset-0 z-50 bg-black/40 dark:bg-black/60 backdrop-blur-sm"
                            onClick={() => setIsOpen(false)}
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 20 }}
                            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                            className="fixed z-50 top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg mx-4"
                        >
                            <div
                                className={cn(
                                    "overflow-hidden",
                                    "bg-white/95 dark:bg-zinc-900/95 backdrop-blur-2xl",
                                    "border border-zinc-200/50 dark:border-zinc-700/50",
                                    "rounded-2xl shadow-2xl shadow-black/15 dark:shadow-black/50",
                                )}
                            >
                                {/* Search Input */}
                                <div className="flex items-center gap-3 px-4 py-4 border-b border-zinc-100 dark:border-zinc-800">
                                    <Search className="w-5 h-5 text-zinc-400" />
                                    <input
                                        type="text"
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        placeholder="Search sections..."
                                        autoFocus
                                        className={cn(
                                            "flex-1 bg-transparent outline-none",
                                            "text-sm text-zinc-900 dark:text-zinc-100",
                                            "placeholder:text-zinc-400"
                                        )}
                                    />
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                                    >
                                        <X className="w-4 h-4 text-zinc-400" />
                                    </button>
                                </div>

                                {/* Results */}
                                <div className="max-h-80 overflow-y-auto p-2">
                                    {filteredItems.length === 0 ? (
                                        <div className="py-8 text-center text-sm text-zinc-500">
                                            No results found for "{query}"
                                        </div>
                                    ) : (
                                        <div className="space-y-1">
                                            {filteredItems.map((item, index) => {
                                                const Icon = item.icon;
                                                const isSelected = index === selectedIndex;
                                                return (
                                                    <button
                                                        key={item.id}
                                                        onClick={() => item.action?.()}
                                                        onMouseEnter={() => setSelectedIndex(index)}
                                                        className={cn(
                                                            "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl",
                                                            "transition-colors duration-100",
                                                            isSelected
                                                                ? "bg-zinc-100 dark:bg-zinc-800"
                                                                : "hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                                                        )}
                                                    >
                                                        <div className={cn(
                                                            "w-8 h-8 flex items-center justify-center rounded-lg",
                                                            isSelected
                                                                ? "bg-zinc-200 dark:bg-zinc-700"
                                                                : "bg-zinc-100 dark:bg-zinc-800"
                                                        )}>
                                                            <Icon className={cn(
                                                                "w-4 h-4",
                                                                isSelected
                                                                    ? "text-zinc-900 dark:text-zinc-100"
                                                                    : "text-zinc-500 dark:text-zinc-400"
                                                            )} />
                                                        </div>
                                                        <span className={cn(
                                                            "flex-1 text-left text-sm font-medium",
                                                            isSelected
                                                                ? "text-zinc-900 dark:text-zinc-100"
                                                                : "text-zinc-600 dark:text-zinc-400"
                                                        )}>
                                                            {item.label}
                                                        </span>
                                                        {item.shortcut && (
                                                            <kbd className={cn(
                                                                "px-2 py-0.5 text-[10px] font-medium",
                                                                "bg-zinc-100 dark:bg-zinc-800",
                                                                "text-zinc-500 dark:text-zinc-400",
                                                                "rounded border border-zinc-200 dark:border-zinc-700"
                                                            )}>
                                                                {item.shortcut}
                                                            </kbd>
                                                        )}
                                                        {isSelected && (
                                                            <CornerDownLeft className="w-4 h-4 text-zinc-400" />
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>

                                {/* Footer */}
                                <div className={cn(
                                    "flex items-center justify-between px-4 py-3",
                                    "border-t border-zinc-100 dark:border-zinc-800",
                                    "text-[11px] text-zinc-400"
                                )}>
                                    <div className="flex items-center gap-4">
                                        <span className="flex items-center gap-1">
                                            <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-700">↑↓</kbd>
                                            navigate
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-700">↵</kbd>
                                            select
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-700">esc</kbd>
                                            close
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
