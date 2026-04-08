'use client';

import { CalendarProvider } from '@/lib/calendar-context';
import { Navbar } from '@/components/calendar/Navbar';
import { WallCalendar } from '@/components/calendar/WallCalendar';
import { ReminderPopup } from '@/components/calendar/ReminderPopup';

export default function Home() {
  return (
    <CalendarProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <WallCalendar />
        </main>
        <ReminderPopup />
      </div>
    </CalendarProvider>
  );
}
