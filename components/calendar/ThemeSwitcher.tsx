'use client';

import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useCalendar } from '@/lib/calendar-context';
import { cn } from '@/lib/utils';

export function ThemeSwitcher() {
  const { state, toggleTheme } = useCalendar();
  const isDark = state.theme === 'dark';

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'relative w-14 h-7 rounded-full p-0.5 transition-colors duration-300',
        isDark ? 'bg-slate-700' : 'bg-amber-200'
      )}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Background icons */}
      <div className="absolute inset-0 flex items-center justify-between px-1.5">
        <Sun className={cn(
          'w-4 h-4 transition-opacity',
          isDark ? 'opacity-30 text-slate-500' : 'opacity-0'
        )} />
        <Moon className={cn(
          'w-4 h-4 transition-opacity',
          isDark ? 'opacity-0' : 'opacity-30 text-amber-600'
        )} />
      </div>

      {/* Toggle circle */}
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={cn(
          'relative w-6 h-6 rounded-full flex items-center justify-center',
          'shadow-md',
          isDark ? 'bg-slate-900 ml-auto' : 'bg-white'
        )}
      >
        <motion.div
          initial={false}
          animate={{ rotate: isDark ? 360 : 0 }}
          transition={{ duration: 0.5 }}
        >
          {isDark ? (
            <Moon className="w-3.5 h-3.5 text-slate-300" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-amber-500" />
          )}
        </motion.div>
      </motion.div>
    </motion.button>
  );
}
