'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, isToday } from 'date-fns';
import { Bell, X, StickyNote } from 'lucide-react';
import { useCalendar } from '@/lib/calendar-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ReminderPopup() {
  const { state, getNotesForDate } = useCalendar();
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  const todayNotes = getNotesForDate(new Date());

  useEffect(() => {
    // Show popup after a delay if there are notes for today
    if (todayNotes.length > 0 && !hasShown) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        setHasShown(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [todayNotes.length, hasShown]);

  if (todayNotes.length === 0) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-4 right-4 z-50 max-w-sm w-full"
        >
          <div className="bg-card border border-border rounded-2xl shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-primary/10 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Bell className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Reminder</h4>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(), 'EEEE, MMM d')}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => setIsVisible(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-start gap-3">
                <StickyNote className="w-5 h-5 text-amber-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium mb-1">
                    You have {todayNotes.length} note{todayNotes.length > 1 ? 's' : ''} today
                  </p>
                  <div className="space-y-2">
                    {todayNotes.slice(0, 2).map(note => (
                      <div
                        key={note.id}
                        className={cn(
                          'p-2 rounded-lg text-xs line-clamp-2',
                          note.color === 'yellow' && 'bg-amber-100 dark:bg-amber-900/30',
                          note.color === 'pink' && 'bg-pink-100 dark:bg-pink-900/30',
                          note.color === 'blue' && 'bg-blue-100 dark:bg-blue-900/30',
                          note.color === 'green' && 'bg-green-100 dark:bg-green-900/30'
                        )}
                      >
                        {note.content}
                      </div>
                    ))}
                    {todayNotes.length > 2 && (
                      <p className="text-xs text-muted-foreground">
                        +{todayNotes.length - 2} more note{todayNotes.length - 2 > 1 ? 's' : ''}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 pb-4">
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => setIsVisible(false)}
              >
                Got it
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
