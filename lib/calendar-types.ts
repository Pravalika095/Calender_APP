export interface Note {
  id: string;
  date: string;
  endDate?: string;
  content: string;
  color: 'yellow' | 'pink' | 'blue' | 'green';
  type: 'single' | 'range' | 'month';
  createdAt: number;
}

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface Holiday {
  date: string;
  name: string;
  color: string;
}

export interface CalendarState {
  currentDate: Date;
  selectedRange: DateRange;
  notes: Note[];
  theme: 'light' | 'dark';
  disablePastDates: boolean;
}

export const HOLIDAYS: Holiday[] = [
  { date: '2026-01-01', name: 'New Year', color: '#ef4444' },
  { date: '2026-01-14', name: 'Makar Sankranti', color: '#f97316' },
  { date: '2026-01-26', name: 'Republic Day', color: '#22c55e' },
  { date: '2026-03-14', name: 'Holi', color: '#ec4899' },
  { date: '2026-04-02', name: 'Ram Navami', color: '#f97316' },
  { date: '2026-04-06', name: 'Mahavir Jayanti', color: '#eab308' },
  { date: '2026-04-10', name: 'Good Friday', color: '#6b7280' },
  { date: '2026-05-01', name: 'May Day', color: '#ef4444' },
  { date: '2026-05-07', name: 'Buddha Purnima', color: '#3b82f6' },
  { date: '2026-06-27', name: 'Eid ul-Fitr', color: '#22c55e' },
  { date: '2026-08-15', name: 'Independence Day', color: '#f97316' },
  { date: '2026-08-25', name: 'Janmashtami', color: '#3b82f6' },
  { date: '2026-09-03', name: 'Eid ul-Adha', color: '#22c55e' },
  { date: '2026-10-02', name: 'Gandhi Jayanti', color: '#eab308' },
  { date: '2026-10-20', name: 'Dussehra', color: '#ef4444' },
  { date: '2026-11-09', name: 'Diwali', color: '#f97316' },
  { date: '2026-11-14', name: "Children's Day", color: '#ec4899' },
  { date: '2026-12-25', name: 'Christmas', color: '#22c55e' },
];

export const SEASONAL_IMAGES: Record<number, { url: string; alt: string }> = {
  0: { url: 'https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=800&q=80', alt: 'Winter forest' },
  1: { url: 'https://images.unsplash.com/photo-1457269449834-928af64c684d?w=800&q=80', alt: 'Winter landscape' },
  2: { url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80', alt: 'Spring flowers' },
  3: { url: 'https://images.unsplash.com/photo-1462275646964-a0e3571f4f9f?w=800&q=80', alt: 'Cherry blossoms' },
  4: { url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80', alt: 'Green meadow' },
  5: { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', alt: 'Summer beach' },
  6: { url: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&q=80', alt: 'Summer sunset' },
  7: { url: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800&q=80', alt: 'Late summer' },
  8: { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', alt: 'Autumn leaves' },
  9: { url: 'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?w=800&q=80', alt: 'Fall foliage' },
  10: { url: 'https://images.unsplash.com/photo-1510942201312-84e7962f6dbb?w=800&q=80', alt: 'Late autumn' },
  11: { url: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=800&q=80', alt: 'Winter snow' },
};

export const NOTE_COLORS = {
  yellow: 'bg-note-yellow',
  pink: 'bg-note-pink',
  blue: 'bg-note-blue',
  green: 'bg-note-green',
} as const;
