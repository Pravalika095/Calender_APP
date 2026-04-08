'use client';

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { format, startOfMonth } from 'date-fns';
import type { Note, DateRange, CalendarState } from './calendar-types';

type CalendarAction =
  | { type: 'SET_CURRENT_DATE'; payload: Date }
  | { type: 'SET_SELECTED_RANGE'; payload: DateRange }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'DELETE_NOTE'; payload: string }
  | { type: 'UPDATE_NOTE'; payload: Note }
  | { type: 'SET_THEME'; payload: 'light' | 'dark' }
  | { type: 'TOGGLE_DISABLE_PAST_DATES' }
  | { type: 'LOAD_STATE'; payload: Partial<CalendarState> };

const initialState: CalendarState = {
  currentDate: startOfMonth(new Date()),
  selectedRange: { start: null, end: null },
  notes: [],
  theme: 'light',
  disablePastDates: false,
};

function calendarReducer(state: CalendarState, action: CalendarAction): CalendarState {
  switch (action.type) {
    case 'SET_CURRENT_DATE':
      return { ...state, currentDate: action.payload };
    case 'SET_SELECTED_RANGE':
      return { ...state, selectedRange: action.payload };
    case 'ADD_NOTE':
      return { ...state, notes: [...state.notes, action.payload] };
    case 'DELETE_NOTE':
      return { ...state, notes: state.notes.filter(note => note.id !== action.payload) };
    case 'UPDATE_NOTE':
      return {
        ...state,
        notes: state.notes.map(note =>
          note.id === action.payload.id ? action.payload : note
        ),
      };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'TOGGLE_DISABLE_PAST_DATES':
      return { ...state, disablePastDates: !state.disablePastDates };
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

interface CalendarContextType {
  state: CalendarState;
  dispatch: React.Dispatch<CalendarAction>;
  goToToday: () => void;
  goToMonth: (date: Date) => void;
  selectDate: (date: Date) => void;
  clearSelection: () => void;
  addNote: (note: Omit<Note, 'id' | 'createdAt'>) => void;
  deleteNote: (id: string) => void;
  updateNote: (note: Note) => void;
  toggleTheme: () => void;
  getNotesForDate: (date: Date) => Note[];
}

const CalendarContext = createContext<CalendarContextType | null>(null);

export function CalendarProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(calendarReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('calendar-state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({
          type: 'LOAD_STATE',
          payload: {
            notes: parsed.notes || [],
            theme: parsed.theme || 'light',
            disablePastDates: parsed.disablePastDates || false,
            selectedRange: {
              start: parsed.selectedRange?.start ? new Date(parsed.selectedRange.start) : null,
              end: parsed.selectedRange?.end ? new Date(parsed.selectedRange.end) : null,
            },
          },
        });
      } catch (e) {
        console.error('Failed to parse calendar state:', e);
      }
    }
  }, []);

  // Save to localStorage on state change
  useEffect(() => {
    const toSave = {
      notes: state.notes,
      theme: state.theme,
      disablePastDates: state.disablePastDates,
      selectedRange: {
        start: state.selectedRange.start?.toISOString() || null,
        end: state.selectedRange.end?.toISOString() || null,
      },
    };
    localStorage.setItem('calendar-state', JSON.stringify(toSave));
  }, [state.notes, state.theme, state.disablePastDates, state.selectedRange]);

  // Apply theme
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  const goToToday = useCallback(() => {
    dispatch({ type: 'SET_CURRENT_DATE', payload: startOfMonth(new Date()) });
  }, []);

  const goToMonth = useCallback((date: Date) => {
    dispatch({ type: 'SET_CURRENT_DATE', payload: startOfMonth(date) });
  }, []);

  const selectDate = useCallback((date: Date) => {
    const { start, end } = state.selectedRange;
    
    if (!start || (start && end)) {
      dispatch({ type: 'SET_SELECTED_RANGE', payload: { start: date, end: null } });
    } else {
      if (date < start) {
        dispatch({ type: 'SET_SELECTED_RANGE', payload: { start: date, end: start } });
      } else {
        dispatch({ type: 'SET_SELECTED_RANGE', payload: { start, end: date } });
      }
    }
  }, [state.selectedRange]);

  const clearSelection = useCallback(() => {
    dispatch({ type: 'SET_SELECTED_RANGE', payload: { start: null, end: null } });
  }, []);

  const addNote = useCallback((note: Omit<Note, 'id' | 'createdAt'>) => {
    const newNote: Note = {
      ...note,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    dispatch({ type: 'ADD_NOTE', payload: newNote });
  }, []);

  const deleteNote = useCallback((id: string) => {
    dispatch({ type: 'DELETE_NOTE', payload: id });
  }, []);

  const updateNote = useCallback((note: Note) => {
    dispatch({ type: 'UPDATE_NOTE', payload: note });
  }, []);

  const toggleTheme = useCallback(() => {
    dispatch({ type: 'SET_THEME', payload: state.theme === 'light' ? 'dark' : 'light' });
  }, [state.theme]);

  const getNotesForDate = useCallback((date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return state.notes.filter(note => {
      if (note.type === 'single') {
        return note.date === dateStr;
      }
      if (note.type === 'range' && note.endDate) {
        return dateStr >= note.date && dateStr <= note.endDate;
      }
      if (note.type === 'month') {
        return dateStr.startsWith(note.date.slice(0, 7));
      }
      return false;
    });
  }, [state.notes]);

  return (
    <CalendarContext.Provider
      value={{
        state,
        dispatch,
        goToToday,
        goToMonth,
        selectDate,
        clearSelection,
        addNote,
        deleteNote,
        updateNote,
        toggleTheme,
        getNotesForDate,
      }}
    >
      {children}
    </CalendarContext.Provider>
  );
}

export function useCalendar() {
  const context = useContext(CalendarContext);
  if (!context) {
    throw new Error('useCalendar must be used within a CalendarProvider');
  }
  return context;
}
