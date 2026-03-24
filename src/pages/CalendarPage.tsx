import { useState, useMemo, useCallback } from "react";
import { ChevronLeft, ChevronRight, Plus, Pencil, Trash2, X, Star, Globe } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  getBsYears,
  getBsDaysInMonth,
  bsToAd,
  adToBs,
  BS_MONTHS,
} from "@/lib/bs-date-utils";
import {
  getEvent,
  setEvent,
  deleteEvent,
  getDaysWithEvents,
  type CalendarEvent,
} from "@/lib/calendar-store";
import {
  getLocalizedWeekdays,
  getMonthName,
  localizedNumber,
  formatBsDate,
  formatAdDate,
  calendarT,
  BS_MONTHS_EN,
} from "@/lib/calendar-language";
import { useApp } from "@/contexts/AppContext";
import {
  getBsHolidaysForYear,
  hasBsHolidayForYear,
  getBsHolidayDaysInMonth,
  getAdHolidayForYear,
  getTithisForYear,
} from "@/lib/calendar-data-loader";

type HolidayEntry = { title: string; description: string; holiday?: boolean };

export default function CalendarPage() {
  const { language } = useApp();
  const lang = language;

  const todayBs = useMemo(() => adToBs(new Date()), []);
  const bsYears = useMemo(() => getBsYears(), []);

  const [currentYear, setCurrentYear] = useState(todayBs?.year ?? bsYears[bsYears.length - 1]);
  const [currentMonth, setCurrentMonth] = useState(todayBs?.month ?? 1);
  const [selectedDay, setSelectedDay] = useState<number | null>(todayBs?.day ?? null);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const monthNameKey = BS_MONTHS[currentMonth - 1];
  const localizedMonthName = getMonthName(currentMonth, lang);
  const daysInMonth = getBsDaysInMonth(currentYear, currentMonth);
  const weekdays = getLocalizedWeekdays(lang);

  const firstDayWeekday = useMemo(() => {
    const adDate = bsToAd(currentYear, currentMonth, 1);
    return adDate ? adDate.getDay() : 0;
  }, [currentYear, currentMonth]);

  const eventDays = useMemo(
    () => getDaysWithEvents(currentYear, monthNameKey),
    [currentYear, monthNameKey, selectedDay, isEditing]
  );

  const holidayDays = useMemo(
    () => getBsHolidayDaysInMonth(currentYear, monthNameKey),
    [currentYear, monthNameKey]
  );

  const goMonth = useCallback(
    (delta: number) => {
      let newMonth = currentMonth + delta;
      let newYear = currentYear;
      if (newMonth < 1) { newMonth = 12; newYear--; }
      else if (newMonth > 12) { newMonth = 1; newYear++; }
      if (bsYears.includes(newYear)) {
        setCurrentYear(newYear);
        setCurrentMonth(newMonth);
        setSelectedDay(null);
        setIsEditing(false);
      }
    },
    [currentMonth, currentYear, bsYears]
  );

  const getAdForDay = useCallback(
    (day: number) => bsToAd(currentYear, currentMonth, day),
    [currentYear, currentMonth]
  );

  const isToday = useCallback(
    (day: number) =>
      todayBs !== null &&
      todayBs.year === currentYear &&
      todayBs.month === currentMonth &&
      todayBs.day === day,
    [todayBs, currentYear, currentMonth]
  );

  const selectedEvent = useMemo<CalendarEvent | null>(() => {
    if (selectedDay === null) return null;
    return getEvent(currentYear, monthNameKey, selectedDay);
  }, [selectedDay, currentYear, monthNameKey, isEditing]);

  const selectedBsHolidays = useMemo(() => {
    if (selectedDay === null) return [];
    return getBsHolidaysForYear(currentYear, monthNameKey, selectedDay);
  }, [selectedDay, currentYear, monthNameKey]);

  const selectedTithis = useMemo(() => {
    if (selectedDay === null) return [];
    return getTithisForYear(currentYear, monthNameKey, selectedDay);
  }, [selectedDay, currentYear, monthNameKey]);

  const selectedAdHoliday = useMemo(() => {
    if (selectedDay === null) return null;
    const ad = bsToAd(currentYear, currentMonth, selectedDay);
    if (!ad) return null;
    return getAdHolidayForYear(currentYear, ad);
  }, [selectedDay, currentYear, currentMonth]);

  const handleSave = () => {
    if (selectedDay === null) return;
    setEvent(currentYear, monthNameKey, selectedDay, { title: editTitle, description: editDesc });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (selectedDay === null) return;
    deleteEvent(currentYear, monthNameKey, selectedDay);
    setIsEditing(false);
    setSelectedDay(null);
  };

  const startEdit = (event: CalendarEvent | null) => {
    setEditTitle(event?.title ?? "");
    setEditDesc(event?.description ?? "");
    setIsEditing(true);
  };

  const calendarCells = useMemo(() => {
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDayWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [firstDayWeekday, daysInMonth]);

  return (
    <div className="px-4 py-5 animate-page-enter">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-xl font-bold text-foreground">{calendarT("calendar.title", lang)}</h1>
        {todayBs && (
          <p className="text-[13px] text-muted-foreground mt-0.5">
            {calendarT("calendar.todayLabel", lang)}: <span className="text-foreground font-medium">{formatBsDate(todayBs.year, todayBs.month, todayBs.day, lang)} {calendarT("calendar.bs", lang)}</span>
          </p>
        )}
      </div>

      <div className="space-y-3">
        {/* Header: Year selector + month nav */}
        <div className="bg-card rounded-2xl border border-border/40 p-4 space-y-3 shadow-card">
          <div className="flex items-center justify-between gap-2">
          <div className="flex gap-2">
            <Select
              value={String(currentYear)}
              onValueChange={(v) => {
                setCurrentYear(Number(v));
                setSelectedDay(null);
                setIsEditing(false);
              }}
            >
              <SelectTrigger className="w-28 bg-muted/50">
                <SelectValue>
                  {localizedNumber(currentYear, lang)} {calendarT("calendar.bs", lang)}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="max-h-60 bg-popover">
                {bsYears.map((y) => (
                  <SelectItem key={y} value={String(y)}>
                    {localizedNumber(y, lang)} {calendarT("calendar.bs", lang)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={String(currentMonth)}
              onValueChange={(v) => {
                setCurrentMonth(Number(v));
                setSelectedDay(null);
                setIsEditing(false);
              }}
            >
              <SelectTrigger className="w-32 bg-muted/50">
                <SelectValue>
                  {localizedMonthName}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="max-h-60 bg-popover">
                {BS_MONTHS_EN.map((_, index) => (
                  <SelectItem key={index} value={String(index + 1)}>
                    {getMonthName(index + 1, lang)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {todayBs && (
            <button
              onClick={() => {
                setCurrentYear(todayBs.year);
                setCurrentMonth(todayBs.month);
                setSelectedDay(todayBs.day);
                setIsEditing(false);
              }}
              className="text-xs text-primary font-medium px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors"
            >
              {calendarT("calendar.today", lang)}
            </button>
          )}
        </div>

            <div className="flex items-center justify-between">
              <Button variant="ghost" size="icon" onClick={() => goMonth(-1)} className="h-9 w-9">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <div className="text-center">
                <h2 className="text-lg font-bold text-foreground">
                  {localizedMonthName} {localizedNumber(currentYear, lang)}
                </h2>
                {(() => {
                  const adStart = bsToAd(currentYear, currentMonth, 1);
                  const adEnd = bsToAd(currentYear, currentMonth, daysInMonth);
                  if (!adStart || !adEnd) return null;
                  const startMonth = adStart.toLocaleString('en-US', { month: 'long' });
                  const endMonth = adEnd.toLocaleString('en-US', { month: 'long' });
                  const startYear = adStart.getFullYear();
                  const endYear = adEnd.getFullYear();
                  const label = startMonth === endMonth
                    ? `${startMonth} ${startYear}`
                    : startYear === endYear
                    ? `${startMonth}/${endMonth} ${startYear}`
                    : `${startMonth} ${startYear}/${endMonth} ${endYear}`;
                  return <p className="text-xs text-muted-foreground mt-0.5">{label}</p>;
                })()}
              </div>
              <Button variant="ghost" size="icon" onClick={() => goMonth(1)} className="h-9 w-9">
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>

        {/* Calendar Grid */}
        <div className="bg-card rounded-2xl border border-border/40 p-3 shadow-card">
          <div className="grid grid-cols-7 mb-2">
            {weekdays.map((wd, i) => (
              <div
                key={wd}
                className={`text-center text-xs font-semibold py-1 ${
                  i === 6 ? "text-destructive" : "text-muted-foreground"
                }`}
              >
                {wd}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5">
            {calendarCells.map((day, idx) => {
              if (day === null) return <div key={`empty-${idx}`} className="aspect-square" />;
              const today = isToday(day);
              const selected = selectedDay === day;
              const hasEvent = eventDays.has(day);
              const hasHoliday = hasBsHolidayForYear(currentYear, monthNameKey, day);
              const adDate = getAdForDay(day);
              const isSaturday = (idx % 7) === 6;

              return (
                <button
                  key={day}
                  onClick={() => {
                    setSelectedDay(day === selectedDay ? null : day);
                    setIsEditing(false);
                  }}
                  className={`
                    relative aspect-square flex flex-col items-center justify-center rounded-lg
                    text-sm font-medium transition-all touch-feedback
                    ${today
                      ? "bg-primary text-primary-foreground shadow-md"
                      : selected
                      ? "bg-primary/15 text-primary ring-1 ring-primary/30"
                      : hasHoliday
                      ? "text-destructive font-semibold hover:bg-destructive/10"
                      : isSaturday
                      ? "text-destructive hover:bg-destructive/10"
                      : "text-foreground hover:bg-muted"
                    }
                  `}
                >
                  <span className="text-[13px] leading-none font-semibold">{localizedNumber(day, lang)}</span>
                  {adDate && (
                    <span className={`text-[10px] leading-none mt-0.5 font-medium ${today ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                      {localizedNumber(adDate.getDate(), lang)}
                    </span>
                  )}
                  {(hasEvent || hasHoliday) && (
                    <span className={`absolute bottom-1 w-1 h-1 rounded-full ${today ? "bg-primary-foreground" : hasHoliday ? "bg-destructive" : "bg-primary"}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Day Detail */}
        {selectedDay !== null && (
          <div className="bg-card rounded-2xl border border-border/40 p-4 space-y-3 animate-fade-up shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground">
                  {formatBsDate(currentYear, currentMonth, selectedDay, lang)}
                </h3>
                {(() => {
                  const ad = getAdForDay(selectedDay);
                  return ad ? (
                    <p className="text-xs text-muted-foreground">
                      {formatAdDate(ad, lang)}
                    </p>
                  ) : null;
                })()}
              </div>
              <div className="flex gap-1">
                {!isEditing && (
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => startEdit(selectedEvent)}>
                    {selectedEvent ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </Button>
                )}
                {isEditing && (
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsEditing(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* Tithi */}
            {selectedTithis.length > 0 && (
              <div className="bg-primary/6 border border-primary/15 rounded-xl px-4 py-3">
                <p className="text-[10px] font-bold text-primary/60 uppercase tracking-widest mb-1">तिथि</p>
                {selectedTithis.map((tithi, i) => (
                  <p key={i} className="text-sm text-foreground font-semibold leading-snug">{tithi}</p>
                ))}
              </div>
            )}

            {/* BS Holidays/Events */}
            {selectedBsHolidays.map((entry, i) => (
              <div key={i} className={`${entry.holiday !== false ? "bg-destructive/8 border border-destructive/20" : "bg-muted/40 border border-border/40"} rounded-xl p-3.5 flex items-start gap-3`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${entry.holiday !== false ? "bg-destructive/15" : "bg-primary/10"}`}>
                  <Star className={`h-3.5 w-3.5 ${entry.holiday !== false ? "text-destructive" : "text-primary"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-bold text-sm ${entry.holiday !== false ? "text-destructive" : "text-foreground"}`}>{entry.title}</p>
                  {entry.description && <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{entry.description}</p>}
                  {entry.holiday !== false && (
                    <span className="inline-block mt-1.5 text-[9px] font-bold uppercase tracking-wider text-destructive/70 bg-destructive/10 px-2 py-0.5 rounded-full">Public Holiday</span>
                  )}
                </div>
              </div>
            ))}

            {/* AD Holiday */}
            {selectedAdHoliday && (
              <div className="bg-accent/8 border border-accent/20 rounded-xl p-3.5 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center shrink-0">
                  <Globe className="h-3.5 w-3.5 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-foreground text-sm">{selectedAdHoliday.title}</p>
                  {selectedAdHoliday.description && <p className="text-xs text-muted-foreground mt-0.5">{selectedAdHoliday.description}</p>}
                  <span className="inline-block mt-1.5 text-[9px] font-bold uppercase tracking-wider text-accent/70 bg-accent/10 px-2 py-0.5 rounded-full">International</span>
                </div>
              </div>
            )}

            {/* User Event Editor */}
            {isEditing ? (
              <div className="space-y-3">
                <Input placeholder={calendarT("calendar.eventTitle", lang)} value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                <Textarea placeholder={calendarT("calendar.description", lang)} value={editDesc} onChange={(e) => setEditDesc(e.target.value)} rows={3} className="rounded-xl border-border/50 bg-surface" />
                <div className="flex gap-2">
                  <Button onClick={handleSave} className="flex-1" size="sm">{calendarT("calendar.save", lang)}</Button>
                  {selectedEvent && (
                    <Button variant="destructive" size="sm" onClick={handleDelete}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ) : selectedEvent && selectedEvent.title ? (
              <div className="bg-primary/5 rounded-lg p-3 space-y-1">
                <p className="font-semibold text-foreground text-sm">{selectedEvent.title}</p>
                {selectedEvent.description && (
                  <p className="text-xs text-muted-foreground">{selectedEvent.description}</p>
                )}
              </div>
            ) : selectedBsHolidays.length === 0 && !selectedAdHoliday ? (
              <div className="bg-muted/50 rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground">{calendarT("calendar.noData", lang)}</p>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
