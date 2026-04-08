'use client';

import { motion } from 'framer-motion';
import { Calendar, Settings2 } from 'lucide-react';
import { ThemeSwitcher } from './ThemeSwitcher';
import { MiniCalendar } from './MiniCalendar';
import { useCalendar } from '@/lib/calendar-context';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export function Navbar() {
  const { state, dispatch } = useCalendar();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-50 w-full backdrop-blur-xl bg-background/80 border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <Calendar className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-serif font-bold leading-tight">Wall Calendar</h1>
            <p className="text-[10px] text-muted-foreground -mt-0.5">Premium Edition</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <MiniCalendar />

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <Settings2 className="w-4 h-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64" align="end">
              <div className="space-y-4">
                <h4 className="font-medium text-sm">Settings</h4>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="disable-past" className="text-sm">
                    Disable past dates
                  </Label>
                  <Switch
                    id="disable-past"
                    checked={state.disablePastDates}
                    onCheckedChange={() => dispatch({ type: 'TOGGLE_DISABLE_PAST_DATES' })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-sm">Theme</Label>
                  <ThemeSwitcher />
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <div className="hidden sm:block">
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
