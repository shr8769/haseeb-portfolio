'use client';
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Coffee, Sparkles, ChevronDown, Check } from "lucide-react";
import { cn } from "@/utils/cn";

type Theme = "light" | "dark" | "sepia" | "midnight";

const THEMES: { id: Theme; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "midnight", label: "Midnight", icon: Sparkles },
    { id: "light", label: "Light", icon: Sun },
    { id: "sepia", label: "Sepia", icon: Coffee },
    { id: "dark", label: "Dark", icon: Moon },
];

function applyTheme(theme: Theme) {
    document.documentElement.setAttribute("data-theme", theme);
}

export function ThemeSwitcher() {
    const [theme, setTheme] = useState<Theme>("midnight");
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("theme") as Theme | null;
        const initial = saved ?? "midnight";
        setTheme(initial);
        applyTheme(initial);
    }, []);

    const changeTheme = (t: Theme) => {
        setTheme(t);
        localStorage.setItem("theme", t);
        applyTheme(t);
        setOpen(false);
    };

    const currentTheme = THEMES.find(t => t.id === theme) || THEMES[0];
    const Icon = currentTheme.icon;

    return (
        <div className="fixed bottom-6 right-6 z-50 font-sans">
            <motion.button
                onClick={() => setOpen(!open)}
                className={cn(
                    "flex items-center gap-2.5 px-4 py-2.5",
                    "bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl",
                    "border border-zinc-200 dark:border-zinc-800",
                    "rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50",
                    "transition-all duration-200",
                    "text-sm font-medium text-zinc-900 dark:text-zinc-100",
                    "shadow-sm hover:shadow-md"
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                <Icon className="w-4 h-4" />
                <span>{currentTheme.label}</span>
                <ChevronDown className={cn("w-4 h-4 text-zinc-400 transition-transform duration-200", open && "rotate-180")} />
            </motion.button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.2 }}
                        className={cn(
                            "absolute bottom-full right-0 mb-2 w-40",
                            "bg-white dark:bg-zinc-900",
                            "border border-zinc-200 dark:border-zinc-800",
                            "rounded-xl shadow-xl shadow-black/5 dark:shadow-black/20",
                            "overflow-hidden p-1.5"
                        )}
                    >
                        {THEMES.map((t) => {
                            const ItemIcon = t.icon;
                            const isActive = theme === t.id;
                            return (
                                <button
                                    key={t.id}
                                    onClick={() => changeTheme(t.id)}
                                    className={cn(
                                        "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg",
                                        "text-sm transition-colors",
                                        isActive
                                            ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-medium"
                                            : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                                    )}
                                >
                                    <ItemIcon className="w-4 h-4" />
                                    <span className="flex-1 text-left">{t.label}</span>
                                    {isActive && <Check className="w-3.5 h-3.5" />}
                                </button>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
