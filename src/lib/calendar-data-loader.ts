/**
 * Calendar Data Loader
 * Auto-detects year folders from src/data/Calender/{year}/
 * and loads bs-holidays.json, ad-holidays.json, tithi.json
 */

type HolidayEntry = { title: string; description: string; holiday?: boolean };

// ── BS Holidays ──
// Format in file: { "YEAR": { "Month": { "day": [entries] } } }
const bsHolidayModules = import.meta.glob<Record<string, Record<string, Record<string, HolidayEntry[]>>>>(
  "@/data/Calender/*/bs-holidays.json",
  { eager: true, import: "default" }
);

// Merged: { "2082": { "Falgun": { "3": [...] } } }
const allBsHolidays: Record<string, Record<string, Record<string, HolidayEntry[]>>> = {};

for (const [path, data] of Object.entries(bsHolidayModules)) {
  const match = path.match(/Calender\/(\d+)\//);
  if (match && data) {
    const year = match[1];
    // The file contains { "2082": { ... } }, extract the year key
    if (data[year]) {
      allBsHolidays[year] = data[year];
    } else {
      // Fallback: use entire data as the year's data
      allBsHolidays[year] = data as any;
    }
  }
}

// ── AD Holidays ──
// Format in file: { "1": { "1": { title, description } } }
const adHolidayModules = import.meta.glob<Record<string, Record<string, HolidayEntry>>>(
  "@/data/Calender/*/ad-holidays.json",
  { eager: true, import: "default" }
);

// Per-year AD holidays: { 2082: { "1": { "1": entry } } }
const allAdHolidays: Record<number, Record<string, Record<string, HolidayEntry>>> = {};

for (const [path, data] of Object.entries(adHolidayModules)) {
  const match = path.match(/Calender\/(\d+)\//);
  if (match && data) {
    allAdHolidays[Number(match[1])] = data as Record<string, Record<string, HolidayEntry>>;
  }
}

// ── Tithi ──
// Format in file: { "Month": { "day": ["tithi1", "tithi2"] } }
const tithiModules = import.meta.glob<Record<string, Record<string, string[]>>>(
  "@/data/Calender/*/tithi.json",
  { eager: true, import: "default" }
);

const allTithi: Record<number, Record<string, Record<string, string[]>>> = {};

for (const [path, data] of Object.entries(tithiModules)) {
  const match = path.match(/Calender\/(\d+)\//);
  if (match && data) {
    allTithi[Number(match[1])] = data as Record<string, Record<string, string[]>>;
  }
}

// ── Public API ──

export function getBsHolidaysForYear(year: number, month: string, day: number): HolidayEntry[] {
  const yearData = allBsHolidays[String(year)];
  if (!yearData) return [];
  const monthData = yearData[month];
  if (!monthData) return [];
  return monthData[String(day)] || [];
}

export function hasBsHolidayForYear(year: number, month: string, day: number): boolean {
  return getBsHolidaysForYear(year, month, day).some(e => e.holiday !== false);
}

export function getBsHolidayDaysInMonth(year: number, month: string): Set<number> {
  const days = new Set<number>();
  const yearData = allBsHolidays[String(year)];
  if (yearData && yearData[month]) {
    Object.keys(yearData[month]).forEach(d => {
      const entries = yearData[month][d];
      if (entries && entries.some(e => e.holiday !== false)) {
        days.add(Number(d));
      }
    });
  }
  return days;
}

export function getAdHolidayForYear(year: number, adDate: Date): HolidayEntry | null {
  const yearData = allAdHolidays[year];
  if (!yearData) return null;
  const month = String(adDate.getMonth() + 1);
  const day = String(adDate.getDate());
  const monthData = yearData[month];
  if (!monthData) return null;
  return monthData[day] || null;
}

export function getTithisForYear(year: number, month: string, day: number): string[] {
  const yearData = allTithi[year];
  if (!yearData) return [];
  const monthData = yearData[month];
  if (!monthData) return [];
  return monthData[String(day)] || [];
}

/** Get all detected BS years from Calender folders */
export function getCalenderYears(): number[] {
  const yearSet = new Set<number>();
  Object.keys(allBsHolidays).forEach(y => yearSet.add(Number(y)));
  Object.keys(allAdHolidays).forEach(y => yearSet.add(Number(y)));
  Object.keys(allTithi).forEach(y => yearSet.add(Number(y)));
  return Array.from(yearSet).sort();
}
