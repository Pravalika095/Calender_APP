'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { addMonths, subMonths } from 'date-fns';
import { useCalendar } from '@/lib/calendar-context';
import { HeroImage } from './HeroImage';
import { CalendarGrid } from './CalendarGrid';
import { NotesPanel } from './NotesPanel';
import { BindingRings } from './BindingRings';
import { AnalyticsWidget } from './AnalyticsWidget';
import { HolidayLegend } from './HolidayLegend';
import { cn } from '@/lib/utils';

export function WallCalendar() {
  const { state, dispatch } = useCalendar();
  const { currentDate } = state;
  const [showNotes, setShowNotes] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Swipe handling for mobile
  const x = useMotionValue(0);
  const scale = useTransform(x, [-200, 0, 200], [0.95, 1, 0.95]);
  const opacity = useTransform(x, [-200, 0, 200], [0.5, 1, 0.5]);

  const handleDragEnd = (_: any, info: { offset: { x: number }; velocity: { x: number } }) => {
    const threshold = 100;
    const velocity = info.velocity.x;
    const offset = info.offset.x;

    if (offset > threshold || velocity > 500) {
      dispatch({ type: 'SET_CURRENT_DATE', payload: subMonths(currentDate, 1) });
    } else if (offset < -threshold || velocity < -500) {
      dispatch({ type: 'SET_CURRENT_DATE', payload: addMonths(currentDate, 1) });
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 md:py-10">
      {/* Main Calendar Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        {/* Paper texture background */}
        <div className="absolute inset-0 rounded-3xl bg-calendar-paper shadow-[0_25px_60px_-15px] shadow-calendar-shadow" />

        {/* Binding rings */}
        <BindingRings />

        {/* Main content */}
        <div
          ref={containerRef}
          className={cn(
            'relative rounded-3xl overflow-hidden',
            'bg-calendar-paper',
            'border border-border/50'
          )}
        >
          <div className="flex flex-col lg:flex-row">
            {/* Hero Image - top on mobile, left on desktop */}
            <div className="lg:w-2/5 xl:w-1/3">
              <HeroImage month={currentDate.getMonth()} />
            </div>

            {/* Calendar Section */}
            <motion.div
              ref={containerRef}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              style={{ x, scale, opacity }}
              className="flex-1 p-4 md:p-6 lg:p-8 touch-pan-y"
            >
              <CalendarGrid />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Section - Notes & Widgets */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notes Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-card rounded-2xl border border-border p-4 md:p-6 min-h-[400px]"
        >
          <NotesPanel />
        </motion.div>

        {/* Sidebar Widgets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <AnalyticsWidget />
          <HolidayLegend />
        </motion.div>
      </div>
    </div>
  );
}
