'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { Plus, X, StickyNote, Trash2, Calendar, CalendarRange, CalendarDays } from 'lucide-react';
import { useCalendar } from '@/lib/calendar-context';
import { Note } from '@/lib/calendar-types';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const NOTE_COLORS: { value: Note['color']; label: string; class: string }[] = [
  { value: 'yellow', label: 'Yellow', class: 'bg-amber-200 hover:bg-amber-300 dark:bg-amber-400/30 dark:hover:bg-amber-400/40' },
  { value: 'pink', label: 'Pink', class: 'bg-pink-200 hover:bg-pink-300 dark:bg-pink-400/30 dark:hover:bg-pink-400/40' },
  { value: 'blue', label: 'Blue', class: 'bg-blue-200 hover:bg-blue-300 dark:bg-blue-400/30 dark:hover:bg-blue-400/40' },
  { value: 'green', label: 'Green', class: 'bg-green-200 hover:bg-green-300 dark:bg-green-400/30 dark:hover:bg-green-400/40' },
];

export function NotesPanel() {
  const { state, addNote, deleteNote, clearSelection } = useCalendar();
  const { selectedRange, notes, currentDate } = state;
  const [isAdding, setIsAdding] = useState(false);
  const [content, setContent] = useState('');
  const [color, setColor] = useState<Note['color']>('yellow');
  const [noteType, setNoteType] = useState<Note['type']>('single');
  const [filter, setFilter] = useState<'all' | 'single' | 'range' | 'month'>('all');

  const hasSelection = selectedRange.start !== null;
  const hasRange = selectedRange.start && selectedRange.end;

  useEffect(() => {
    if (hasRange) {
      setNoteType('range');
    } else if (hasSelection) {
      setNoteType('single');
    }
  }, [hasSelection, hasRange]);

  const handleAddNote = () => {
    if (!content.trim()) return;

    const note: Omit<Note, 'id' | 'createdAt'> = {
      content: content.trim(),
      color,
      type: noteType,
      date:
        noteType === 'month'
          ? format(currentDate, 'yyyy-MM')
          : selectedRange.start
          ? format(selectedRange.start, 'yyyy-MM-dd')
          : format(new Date(), 'yyyy-MM-dd'),
      endDate:
        noteType === 'range' && selectedRange.end
          ? format(selectedRange.end, 'yyyy-MM-dd')
          : undefined,
    };

    addNote(note);
    setContent('');
    setIsAdding(false);
    if (noteType !== 'month') {
      clearSelection();
    }
  };

  const filteredNotes = notes.filter(note => {
    if (filter === 'all') return true;
    return note.type === filter;
  }).sort((a, b) => b.createdAt - a.createdAt);

  const getNoteTypeIcon = (type: Note['type']) => {
    switch (type) {
      case 'single':
        return <Calendar className="w-3 h-3" />;
      case 'range':
        return <CalendarRange className="w-3 h-3" />;
      case 'month':
        return <CalendarDays className="w-3 h-3" />;
    }
  };

  const formatNoteDate = (note: Note) => {
    if (note.type === 'month') {
      return format(new Date(note.date + '-01'), 'MMMM yyyy');
    }
    if (note.type === 'range' && note.endDate) {
      return `${format(new Date(note.date), 'MMM d')} - ${format(new Date(note.endDate), 'MMM d, yyyy')}`;
    }
    return format(new Date(note.date), 'MMMM d, yyyy');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <StickyNote className="w-5 h-5" />
          Notes
        </h3>
        <Button
          size="sm"
          onClick={() => setIsAdding(true)}
          className="gap-1.5"
        >
          <Plus className="w-4 h-4" />
          Add Note
        </Button>
      </div>

      {/* Selection info */}
      {hasSelection && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 rounded-xl bg-primary/10 border border-primary/20"
        >
          <div className="text-sm font-medium text-primary">
            {hasRange ? (
              <>
                Selected: {format(selectedRange.start!, 'MMM d')} - {format(selectedRange.end!, 'MMM d, yyyy')}
              </>
            ) : (
              <>Selected: {format(selectedRange.start!, 'MMMM d, yyyy')}</>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearSelection}
            className="mt-1 h-7 text-xs"
          >
            Clear selection
          </Button>
        </motion.div>
      )}

      {/* Add note form */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 overflow-hidden"
          >
            <div className="p-4 rounded-2xl bg-card border border-border shadow-lg">
              {/* Note type selector */}
              <div className="flex gap-2 mb-3">
                <button
                  onClick={() => setNoteType('single')}
                  disabled={!hasSelection}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-medium transition-all',
                    noteType === 'single'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-accent',
                    !hasSelection && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Single Date
                </button>
                <button
                  onClick={() => setNoteType('range')}
                  disabled={!hasRange}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-medium transition-all',
                    noteType === 'range'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-accent',
                    !hasRange && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  <CalendarRange className="w-3.5 h-3.5" />
                  Date Range
                </button>
                <button
                  onClick={() => setNoteType('month')}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-medium transition-all',
                    noteType === 'month'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-accent'
                  )}
                >
                  <CalendarDays className="w-3.5 h-3.5" />
                  Full Month
                </button>
              </div>

              <Textarea
                placeholder="Write your note..."
                value={content}
                onChange={e => setContent(e.target.value)}
                className="min-h-[80px] mb-3 resize-none"
              />

              {/* Color picker */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs text-muted-foreground">Color:</span>
                <div className="flex gap-1.5">
                  {NOTE_COLORS.map(c => (
                    <button
                      key={c.value}
                      onClick={() => setColor(c.value)}
                      className={cn(
                        'w-6 h-6 rounded-full transition-all',
                        c.class,
                        color === c.value && 'ring-2 ring-offset-2 ring-primary'
                      )}
                      title={c.label}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={handleAddNote} className="flex-1">
                  Save Note
                </Button>
                <Button variant="outline" onClick={() => setIsAdding(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter tabs */}
      <div className="flex gap-1 mb-3 p-1 bg-muted rounded-lg">
        {(['all', 'single', 'range', 'month'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'flex-1 px-2 py-1.5 text-xs font-medium rounded-md transition-all',
              filter === f
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Notes list */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        <AnimatePresence mode="popLayout">
          {filteredNotes.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8 text-muted-foreground"
            >
              <StickyNote className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No notes yet</p>
              <p className="text-xs">Select a date and add your first note</p>
            </motion.div>
          ) : (
            filteredNotes.map(note => (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={cn(
                  'p-3 rounded-xl shadow-sm relative group',
                  'transform rotate-[0.5deg] hover:rotate-0 transition-transform',
                  note.color === 'yellow' && 'bg-amber-100 dark:bg-amber-900/30',
                  note.color === 'pink' && 'bg-pink-100 dark:bg-pink-900/30',
                  note.color === 'blue' && 'bg-blue-100 dark:bg-blue-900/30',
                  note.color === 'green' && 'bg-green-100 dark:bg-green-900/30'
                )}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    {getNoteTypeIcon(note.type)}
                    <span>{formatNoteDate(note)}</span>
                  </div>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/20 rounded transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-destructive" />
                  </button>
                </div>
                <p className="text-sm text-foreground whitespace-pre-wrap">{note.content}</p>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
