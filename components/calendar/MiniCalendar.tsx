'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  isToday,
  addMonths,
  subMonths,
  setMonth,
  setYear,
} from 'date-fns';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { useCalendar } from '@/lib/calendar-context';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

export function MiniCalendar() {
  const { state, goToMonth } = useCalendar();
  const [open, setOpen] = useState(false);
  const [viewDate, setViewDate] = useState(state.currentDate);
  const [viewMode, setViewMode] = useState<'calendar' | 'months' | 'years'>('calendar');

  const monthStart = startOfMonth(viewDate);
  const monthEnd = endOfMonth(viewDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const days: Date[] = [];
  let day = calendarStart;
  while (day <= calendarEnd) {
    days.push(day);
    day = addDays(day, 1);
  }

  const currentYear = viewDate.getFullYear();
  const years = Array.from({ length: 12 }, (_, i) => currentYear - 5 + i);

  const handleSelectDate = (date: Date) => {
    goToMonth(date);
    setOpen(false);
  };

  const handleSelectMonth = (monthIndex: number) => {
    setViewDate(setMonth(viewDate, monthIndex));
    setViewMode('calendar');
  };

  const handleSelectYear = (year: number) => {
    setViewDate(setYear(viewDate, year));
    setViewMode('months');
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1.5">
          <CalendarDays className="w-4 h-4" />
          <span className="hidden sm:inline">Quick Nav</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-3" align="end">
        <div className="space-y-2">
          {/* Header */}
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => {
                if (viewMode === 'calendar') setViewDate(subMonths(viewDate, 1));
                else if (viewMode === 'years') setViewDate(setYear(viewDate, currentYear - 12));
              }}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <button
              onClick={() => {
                if (viewMode === 'calendar') setViewMode('months');
                else if (viewMode === 'months') setViewMode('years');
              }}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {viewMode === 'calendar' && format(viewDate, 'MMMM yyyy')}
              {viewMode === 'months' && format(viewDate, 'yyyy')}
              {viewMode === 'years' && `${years[0]} - ${years[years.length - 1]}`}
            </button>

            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => {
                if (viewMode === 'calendar') setViewDate(addMonths(viewDate, 1));
                else if (viewMode === 'years') setViewDate(setYear(viewDate, currentYear + 12));
              }}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <AnimatePresence mode="wait">
            {viewMode === 'calendar' && (
              <motion.div
                key="calendar"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {/* Weekday headers */}
                <div className="grid grid-cols-7 gap-0.5 mb-1">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                    <div
                      key={i}
                      className="text-center text-[10px] text-muted-foreground py-1"
                    >
                      {d}
                    </div>
                  ))}
                </div>

                {/* Days grid */}
                <div className="grid grid-cols-7 gap-0.5">
                  {days.map((date, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectDate(date)}
                      className={cn(
                        'h-7 w-7 text-xs rounded-md transition-all',
                        !isSameMonth(date, viewDate) && 'text-muted-foreground/50',
                        isSameDay(date, state.currentDate) && 'bg-primary text-primary-foreground',
                        isToday(date) && !isSameDay(date, state.currentDate) && 'ring-1 ring-primary',
                        'hover:bg-accent'
                      )}
                    >
                      {format(date, 'd')}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {viewMode === 'months' && (
              <motion.div
                key="months"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-3 gap-1"
              >
                {MONTHS.map((month, i) => (
                  <button
                    key={month}
                    onClick={() => handleSelectMonth(i)}
                    className={cn(
                      'p-2 text-xs rounded-md transition-all hover:bg-accent',
                      viewDate.getMonth() === i && 'bg-primary text-primary-foreground'
                    )}
                  >
                    {month}
                  </button>
                ))}
              </motion.div>
            )}

            {viewMode === 'years' && (
              <motion.div
                key="years"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-3 gap-1"
              >
                {years.map(year => (
                  <button
                    key={year}
                    onClick={() => handleSelectYear(year)}
                    className={cn(
                      'p-2 text-xs rounded-md transition-all hover:bg-accent',
                      viewDate.getFullYear() === year && 'bg-primary text-primary-foreground'
                    )}
                  >
                    {year}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Go to today */}
          <Button
            variant="outline"
            size="sm"
            className="w-full text-xs"
            onClick={() => {
              goToMonth(new Date());
              setOpen(false);
            }}
          >
            Go to Today
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
