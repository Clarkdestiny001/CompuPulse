import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  calcDaysRemaining,
  formatDaysRemainingLabel,
  formatFullDate,
  formatTimeOnly,
  toLocalDateKey,
} from '../data/seedData';
import { Announcement, StudentProfile } from '../types/compupulse';

interface AcademicCalendarProps {
  announcements: Announcement[];
  profile: StudentProfile;
  initialFocusDateIso?: string | null;
  onSelectAnnouncement: (announcement: Announcement) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function AcademicCalendar({
  announcements,
  profile,
  initialFocusDateIso,
  onSelectAnnouncement,
}: AcademicCalendarProps) {
  const initialDate = initialFocusDateIso
    ? new Date(initialFocusDateIso)
    : new Date();

  const [viewMonth, setViewMonth] = useState<Date>(
    () => new Date(initialDate.getFullYear(), initialDate.getMonth(), 1)
  );
  const [selectedDateKey, setSelectedDateKey] = useState<string>(() =>
    toLocalDateKey(initialDate.toISOString())
  );
  const [scopeFilter, setScopeFilter] = useState<'my-dept' | 'all-faculty'>(
    'my-dept'
  );

  useEffect(() => {
    if (initialFocusDateIso) {
      const target = new Date(initialFocusDateIso);
      setViewMonth(new Date(target.getFullYear(), target.getMonth(), 1));
      setSelectedDateKey(toLocalDateKey(target.toISOString()));
    }
  }, [initialFocusDateIso]);

  const scheduledItems = useMemo(() => {
    return announcements
      .filter((a) => {
        if (!a.dueDate) return false;
        if (scopeFilter === 'all-faculty') return true;
        const deptOk =
          a.department === 'All Departments' ||
          a.department === profile.department;
        const levelOk =
          a.level === 'All Levels' || a.level === profile.level;
        return deptOk && levelOk;
      })
      .sort(
        (a, b) =>
          new Date(a.dueDate as string).getTime() -
          new Date(b.dueDate as string).getTime()
      );
  }, [announcements, scopeFilter, profile.department, profile.level]);

  const itemsByDate = useMemo(() => {
    const map = new Map<string, Announcement[]>();
    for (const item of scheduledItems) {
      if (!item.dueDate) continue;
      const key = toLocalDateKey(item.dueDate);
      const existing = map.get(key) ?? [];
      existing.push(item);
      map.set(key, existing);
    }
    return map;
  }, [scheduledItems]);

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<{ date: Date; key: string } | null> = [];
    for (let i = 0; i < firstDayIndex; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(year, month, day);
      cells.push({ date: d, key: toLocalDateKey(d.toISOString()) });
    }
    return cells;
  }, [viewMonth]);

  const todayKey = toLocalDateKey(new Date().toISOString());
  const selectedDayItems = itemsByDate.get(selectedDateKey) ?? [];

  const upcomingItems = useMemo(() => {
    return scheduledItems.filter((item) => {
      if (!item.dueDate) return false;
      return calcDaysRemaining(item.dueDate) >= 0;
    });
  }, [scheduledItems]);

  const monthLabel = viewMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const selectedDateReadable = (() => {
    const [y, m, d] = selectedDateKey.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  })();

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F1530]">
            Academic Calendar
          </h1>
          <p className="mt-1 text-sm text-[#5E5172]">
            Deadlines and faculty events in one place
          </p>
        </div>

        <div
          className="inline-flex items-center p-1 bg-[#EFE7F7] rounded-xl self-start"
          role="group"
          aria-label="Calendar scope"
        >
          <button
            type="button"
            onClick={() => setScopeFilter('my-dept')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              scopeFilter === 'my-dept'
                ? 'bg-white text-[#1F1530] shadow-xs'
                : 'text-[#5E5172] hover:text-[#1F1530]'
            }`}
          >
            My Dept & Faculty
          </button>
          <button
            type="button"
            onClick={() => setScopeFilter('all-faculty')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              scopeFilter === 'all-faculty'
                ? 'bg-white text-[#1F1530] shadow-xs'
                : 'text-[#5E5172] hover:text-[#1F1530]'
            }`}
          >
            All 6 Departments
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 bg-white border border-[#E5DCF0] rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-display text-base sm:text-lg font-bold text-[#1F1530]">
              {monthLabel}
            </h2>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const now = new Date();
                  setViewMonth(new Date(now.getFullYear(), now.getMonth(), 1));
                  setSelectedDateKey(toLocalDateKey(now.toISOString()));
                }}
                className="min-h-[40px] px-3 rounded-xl text-xs font-semibold bg-[#EFE7F7] text-[#5B2A86] hover:bg-[#E4D5F3] transition-colors"
              >
                Today
              </button>
              <button
                type="button"
                aria-label="Previous month"
                onClick={() =>
                  setViewMonth(
                    (prev) =>
                      new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                  )
                }
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-[#E5DCF0] text-[#1F1530] hover:bg-[#EFE7F7] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() =>
                  setViewMonth(
                    (prev) =>
                      new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
                  )
                }
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-[#E5DCF0] text-[#1F1530] hover:bg-[#EFE7F7] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2 text-center">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="text-[11px] font-semibold text-[#5E5172] py-1"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((cell, idx) => {
              if (!cell) {
                return <div key={`empty-${idx}`} className="h-12 sm:h-14" />;
              }

              const dayItems = itemsByDate.get(cell.key) ?? [];
              const hasDeadline = dayItems.some((item) => item.isDeadline);
              const hasEvent = dayItems.some((item) => !item.isDeadline);
              const isSelected = cell.key === selectedDateKey;
              const isToday = cell.key === todayKey;

              return (
                <button
                  key={cell.key}
                  type="button"
                  onClick={() => setSelectedDateKey(cell.key)}
                  aria-label={`${cell.date.toDateString()}${
                    dayItems.length > 0
                      ? `, ${dayItems.length} scheduled item${dayItems.length > 1 ? 's' : ''}`
                      : ''
                  }`}
                  className={`h-12 sm:h-14 rounded-xl flex flex-col items-center justify-center gap-1 text-sm font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] ${
                    isSelected
                      ? 'bg-[#5B2A86] text-white'
                      : isToday
                      ? 'bg-[#EFE7F7] text-[#5B2A86]'
                      : 'text-[#1F1530] hover:bg-[#FAF8FC]'
                  }`}
                >
                  <span>{cell.date.getDate()}</span>
                  <span className="flex items-center gap-1 h-1.5">
                    {hasDeadline && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected ? 'bg-[#FFB088]' : 'bg-[#E8590C]'
                        }`}
                      />
                    )}
                    {hasEvent && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected ? 'bg-white' : 'bg-[#5B2A86]'
                        }`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-[#EFE7F7] flex flex-wrap items-center gap-5 text-xs text-[#5E5172]">
            <span className="inline-flex items-center gap-2 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E8590C]" />
              <span>Deadline (Action required)</span>
            </span>
            <span className="inline-flex items-center gap-2 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5B2A86]" />
              <span>Faculty / Dept. Event</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <section className="bg-white border border-[#E5DCF0] rounded-2xl p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-[#1F1530]">
              {selectedDateReadable}
            </h2>

            {selectedDayItems.length > 0 ? (
              <div className="mt-3 space-y-2.5">
                {selectedDayItems.map((item) => {
                  const daysLeft = item.dueDate
                    ? calcDaysRemaining(item.dueDate)
                    : null;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectAnnouncement(item)}
                      className={`w-full text-left rounded-xl p-3.5 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] ${
                        item.isDeadline
                          ? 'bg-[#FFF7F3] border-[#E8590C]/30 hover:border-[#E8590C]'
                          : 'bg-[#EFE7F7]/60 border-[#DECFF0] hover:border-[#5B2A86]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold mb-1">
                        <span
                          className={
                            item.isDeadline ? 'text-[#E8590C]' : 'text-[#5B2A86]'
                          }
                        >
                          {item.isDeadline ? 'Deadline' : 'Event'} · {item.category}
                        </span>
                        {item.dueDate && (
                          <span className="text-[#5E5172] tabular-nums">
                            {formatTimeOnly(item.dueDate)}
                          </span>
                        )}
                      </div>
                      <p className="font-display text-sm font-bold text-[#1F1530]">
                        {item.title}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#5E5172]">
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#5B2A86]"
                            aria-hidden="true"
                          />
                          {item.publisherName}
                        </span>
                        {item.venue && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3" aria-hidden="true" />
                              {item.venue}
                            </span>
                          </>
                        )}
                        {item.isDeadline && daysLeft !== null && daysLeft >= 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#E8590C]">
                              {formatDaysRemainingLabel(daysLeft)}
                            </span>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-3 py-6 text-center rounded-xl bg-[#FAF8FC] border border-dashed border-[#DECFF0]">
                <CalendarIcon
                  className="w-5 h-5 text-[#5B2A86] mx-auto mb-1.5"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-[#1F1530]">
                  No deadlines or events on this date
                </p>
                <p className="text-xs text-[#5E5172] mt-0.5">
                  Select a highlighted date or browse upcoming items below.
                </p>
              </div>
            )}
          </section>

          <section className="bg-white border border-[#E5DCF0] rounded-2xl p-4 sm:p-5">
            <h2 className="font-display text-base font-bold text-[#1F1530] mb-3">
              Upcoming Deadlines & Events
            </h2>

            {upcomingItems.length > 0 ? (
              <div className="divide-y divide-[#EFE7F7]">
                {upcomingItems.slice(0, 8).map((item) => {
                  const daysLeft = item.dueDate
                    ? calcDaysRemaining(item.dueDate)
                    : 0;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (item.dueDate) {
                          const d = new Date(item.dueDate);
                          setViewMonth(new Date(d.getFullYear(), d.getMonth(), 1));
                          setSelectedDateKey(toLocalDateKey(item.dueDate));
                        }
                        onSelectAnnouncement(item);
                      }}
                      className="w-full text-left py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3 hover:bg-[#FAF8FC] -mx-2 px-2 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          <span
                            className={
                              item.isDeadline
                                ? 'text-[#E8590C]'
                                : 'text-[#5B2A86]'
                            }
                          >
                            {item.isDeadline ? 'Deadline' : 'Event'}
                          </span>
                          <span aria-hidden="true" className="text-[#5E5172]">
                            ·
                          </span>
                          <span className="text-[#5E5172] truncate">
                            {item.department}
                          </span>
                        </div>
                        <p className="mt-0.5 font-display text-sm font-bold text-[#1F1530] truncate">
                          {item.title}
                        </p>
                        {item.dueDate && (
                          <p className="mt-0.5 text-xs text-[#5E5172]">
                            {formatFullDate(item.dueDate)} ·{' '}
                            {formatTimeOnly(item.dueDate)}
                          </p>
                        )}
                      </div>

                      <span
                        className={`shrink-0 inline-flex items-center gap-1 text-xs font-bold tabular-nums px-2 py-1 rounded-md ${
                          item.isDeadline
                            ? 'bg-[#FFF0E8] text-[#E8590C]'
                            : 'bg-[#EFE7F7] text-[#5B2A86]'
                        }`}
                      >
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        <span>{formatDaysRemainingLabel(daysLeft)}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-[#5E5172]">
                No upcoming calendar items found for this filter.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
