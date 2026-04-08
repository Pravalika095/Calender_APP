'use client';

import { motion } from 'framer-motion';
import { format, isSameMonth } from 'date-fns';
import { Star } from 'lucide-react';
import { useCalendar } from '@/lib/calendar-context';
import { HOLIDAYS } from '@/lib/calendar-types';

export function HolidayLegend() {
  const { state } = useCalendar();
  const { currentDate } = state;

  const monthHolidays = HOLIDAYS.filter(holiday => {
    const holidayDate = new Date(holiday.date);
    return isSameMonth(holidayDate, currentDate);
  });

  if (monthHolidays.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-2xl bg-card border border-border"
    >
      <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
        <Star className="w-4 h-4 text-amber-500" />
        Holidays & Events
      </h3>
      <div className="space-y-2">
        {monthHolidays.map((holiday, i) => (
          <motion.div
            key={holiday.date}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 text-sm"
          >
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: holiday.color }}
            />
            <span className="text-muted-foreground text-xs">
              {format(new Date(holiday.date), 'MMM d')}
            </span>
            <span className="font-medium">{holiday.name}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
