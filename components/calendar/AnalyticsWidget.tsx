'use client';

import { motion } from 'framer-motion';
import { format, getDaysInMonth, differenceInDays } from 'date-fns';
import { BarChart3, Calendar, CalendarCheck, CalendarX } from 'lucide-react';
import { useCalendar } from '@/lib/calendar-context';
import { cn } from '@/lib/utils';

export function AnalyticsWidget() {
  const { state } = useCalendar();
  const { currentDate, selectedRange, notes } = state;

  const daysInMonth = getDaysInMonth(currentDate);
  const monthStr = format(currentDate, 'yyyy-MM');

  // Count notes for current month
  const monthNotes = notes.filter(note => {
    if (note.type === 'month') return note.date === monthStr;
    return note.date.startsWith(monthStr);
  });

  // Count selected days
  const selectedDays =
    selectedRange.start && selectedRange.end
      ? differenceInDays(selectedRange.end, selectedRange.start) + 1
      : selectedRange.start
      ? 1
      : 0;

  // Unique dates with notes
  const datesWithNotes = new Set<string>();
  notes.forEach(note => {
    if (note.type === 'single' && note.date.startsWith(monthStr)) {
      datesWithNotes.add(note.date);
    }
    if (note.type === 'range' && note.endDate) {
      const start = new Date(note.date);
      const end = new Date(note.endDate);
      let current = start;
      while (current <= end) {
        const dateStr = format(current, 'yyyy-MM-dd');
        if (dateStr.startsWith(monthStr)) {
          datesWithNotes.add(dateStr);
        }
        current = new Date(current.getTime() + 86400000);
      }
    }
    if (note.type === 'month' && note.date === monthStr) {
      for (let i = 1; i <= daysInMonth; i++) {
        datesWithNotes.add(`${monthStr}-${String(i).padStart(2, '0')}`);
      }
    }
  });

  const bookedDays = datesWithNotes.size;
  const freeDays = daysInMonth - bookedDays;

  const stats = [
    {
      label: 'Total Days',
      value: daysInMonth,
      icon: Calendar,
      color: 'text-foreground',
      bg: 'bg-secondary',
    },
    {
      label: 'With Notes',
      value: bookedDays,
      icon: CalendarCheck,
      color: 'text-green-600 dark:text-green-400',
      bg: 'bg-green-100 dark:bg-green-900/30',
    },
    {
      label: 'Free Days',
      value: freeDays,
      icon: CalendarX,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      label: 'Selected',
      value: selectedDays,
      icon: BarChart3,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
  ];

  const bookedPercentage = Math.round((bookedDays / daysInMonth) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-2xl bg-card border border-border shadow-sm"
    >
      <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
        <BarChart3 className="w-4 h-4" />
        {format(currentDate, 'MMMM')} Insights
      </h3>

      <div className="grid grid-cols-2 gap-2 mb-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className={cn('p-3 rounded-xl', stat.bg)}
          >
            <div className="flex items-center gap-2 mb-1">
              <stat.icon className={cn('w-3.5 h-3.5', stat.color)} />
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
            <div className={cn('text-xl font-bold', stat.color)}>{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Productivity</span>
          <span>{bookedPercentage}% booked</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${bookedPercentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
          />
        </div>
      </div>

      {/* Notes count */}
      <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Notes this month</span>
        <span className="font-semibold">{monthNotes.length}</span>
      </div>
    </motion.div>
  );
}
