import { registerPlugin } from '@capacitor/core';

interface StickyCalendarPlugin {
  start(options: { title: string; content: string }): Promise<void>;
  stop(): Promise<void>;
}

export const StickyCalendar = registerPlugin<StickyCalendarPlugin>(
  'StickyCalendar'
);
