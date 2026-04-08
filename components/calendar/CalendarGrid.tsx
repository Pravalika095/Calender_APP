'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  addMonths,
  subMonths,
} from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { useCalendar } from '@/lib/calendar-context';
import { DayCell } from './DayCell';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface CalendarGridProps {
  onSwipe?: (direction: 'left' | 'right') => void;
}

export function CalendarGrid({ onSwipe }: CalendarGridProps) {
  const { state, dispatch, goToToday } = useCalendar();
  const { currentDate } = state;
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [direction, setDirection] = useState(0);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const days: Date[] = [];
  let day = calendarStart;
  while (day <= calendarEnd) {
    days.push(day);
    day = addDays(day, 1);
  }

  const handlePrevMonth = useCallback(() => {
    setDirection(-1);
    dispatch({ type: 'SET_CURRENT_DATE', payload: subMonths(currentDate, 1) });
  }, [currentDate, dispatch]);

  const handleNextMonth = useCallback(() => {
    setDirection(1);
    dispatch({ type: 'SET_CURRENT_DATE', payload: addMonths(currentDate, 1) });
  }, [currentDate, dispatch]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      rotateY: dir > 0 ? 15 : -15,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
      rotateY: dir > 0 ? -15 : 15,
    }),
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <motion.h2
          key={format(currentDate, 'MMMM-yyyy')}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-3xl font-serif font-bold text-foreground"
        >
          {format(currentDate, 'MMMM yyyy')}
        </motion.h2>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={goToToday}
            className="hidden sm:flex gap-1.5"
          >
            <Calendar className="w-4 h-4" />
            Today
          </Button>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrevMonth}
              className="hover:bg-accent"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNextMonth}
              className="hover:bg-accent"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((day, i) => (
          <div
            key={day}
            className={cn(
              'text-center text-xs md:text-sm font-medium py-2',
              i === 0 || i === 6 ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid with flip animation */}
      <div className="flex-1 overflow-hidden perspective-1000">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={format(currentDate, 'yyyy-MM')}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
              rotateY: { duration: 0.3 },
            }}
            className="grid grid-cols-7 gap-1"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {days.map((date, i) => (
              <DayCell
                key={i}
                date={date}
                isCurrentMonth={isSameMonth(date, currentDate)}
                onHover={setHoverDate}
                hoverDate={hoverDate}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
