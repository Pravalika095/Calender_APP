'use client';

import { motion } from 'framer-motion';
import { format, isSameDay, isToday, isWeekend, isBefore, startOfDay } from 'date-fns';
import { useCalendar } from '@/lib/calendar-context';
import { HOLIDAYS } from '@/lib/calendar-types';
import { cn } from '@/lib/utils';

interface DayCellProps {
  date: Date;
  isCurrentMonth: boolean;
  onHover: (date: Date | null) => void;
  hoverDate: Date | null;
}

export function DayCell({ date, isCurrentMonth, onHover, hoverDate }: DayCellProps) {
  const { state, selectDate, getNotesForDate } = useCalendar();
  const { selectedRange, disablePastDates } = state;

  const dateStr = format(date, 'yyyy-MM-dd');
  const holiday = HOLIDAYS.find(h => h.date === dateStr);
  const notes = getNotesForDate(date);
  const isPast = isBefore(date, startOfDay(new Date()));
  const isDisabled = disablePastDates && isPast;

  const isStart = selectedRange.start && isSameDay(date, selectedRange.start);
  const isEnd = selectedRange.end && isSameDay(date, selectedRange.end);
  const isInRange =
    selectedRange.start &&
    selectedRange.end &&
    date > selectedRange.start &&
    date < selectedRange.end;

  // Preview range while hovering
  const isInPreviewRange =
    selectedRange.start &&
    !selectedRange.end &&
    hoverDate &&
    ((date > selectedRange.start && date <= hoverDate) ||
      (date < selectedRange.start && date >= hoverDate));

  const handleClick = () => {
    if (isDisabled) return;
    selectDate(date);
  };

  return (
    <motion.button
      onClick={handleClick}
      onMouseEnter={() => onHover(date)}
      onMouseLeave={() => onHover(null)}
      disabled={isDisabled}
      whileHover={{ scale: isDisabled ? 1 : 1.05 }}
      whileTap={{ scale: isDisabled ? 1 : 0.95 }}
      className={cn(
        'relative aspect-square p-1 md:p-2 flex flex-col items-center justify-start rounded-lg',
        'transition-all duration-200 ease-out',
        'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1',
        !isCurrentMonth && 'opacity-30',
        isDisabled && 'cursor-not-allowed opacity-40',
        isToday(date) && 'ring-2 ring-primary ring-offset-2',
        isWeekend(date) && isCurrentMonth && !isStart && !isEnd && !isInRange && 'bg-muted/50',
        isStart && 'bg-primary text-primary-foreground rounded-r-none',
        isEnd && 'bg-primary text-primary-foreground rounded-l-none',
        isInRange && 'bg-primary/20 rounded-none',
        isInPreviewRange && 'bg-primary/10 rounded-none',
        !isStart && !isEnd && !isInRange && !isInPreviewRange && 'hover:bg-accent'
      )}
    >
      <span
        className={cn(
          'text-sm md:text-base font-medium',
          isStart || isEnd ? 'text-primary-foreground' : '',
          isToday(date) && !isStart && !isEnd && 'text-primary font-bold'
        )}
      >
        {format(date, 'd')}
      </span>

      {/* Holiday indicator */}
      {holiday && (
        <div
          className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: holiday.color }}
          title={holiday.name}
        />
      )}

      {/* Notes indicator */}
      {notes.length > 0 && (
        <div className="absolute top-0.5 right-0.5 flex gap-0.5">
          {notes.slice(0, 3).map((note, i) => (
            <div
              key={note.id}
              className={cn(
                'w-1.5 h-1.5 rounded-full',
                note.color === 'yellow' && 'bg-amber-400',
                note.color === 'pink' && 'bg-pink-400',
                note.color === 'blue' && 'bg-blue-400',
                note.color === 'green' && 'bg-green-400'
              )}
            />
          ))}
        </div>
      )}
    </motion.button>
  );
}
