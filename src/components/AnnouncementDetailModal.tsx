import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import {
  calcDaysRemaining,
  formatDaysRemainingLabel,
  formatFullDate,
  formatRelativePosted,
  formatTimeOnly,
} from '../data/seedData';
import { Announcement } from '../types/compupulse';

interface AnnouncementDetailModalProps {
  announcement: Announcement | null;
  onClose: () => void;
  onViewInCalendar: (announcement: Announcement) => void;
}

export function AnnouncementDetailModal({
  announcement,
  onClose,
  onViewInCalendar,
}: AnnouncementDetailModalProps) {
  useEffect(() => {
    if (!announcement) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [announcement, onClose]);

  if (!announcement) return null;

  const daysLeft =
    announcement.isDeadline && announcement.dueDate
      ? calcDaysRemaining(announcement.dueDate)
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F1530]/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="announcement-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl bg-white rounded-t-3xl sm:rounded-3xl border border-[#E5DCF0] shadow-xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-[#D7CBE8]" aria-hidden="true" />
        </div>

        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 pt-3 sm:pt-6 pb-4 border-b border-[#EFE7F7]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
              <span className="font-semibold text-[#5B2A86] bg-[#EFE7F7] px-2.5 py-1 rounded-md">
                {announcement.category}
              </span>
              {announcement.isDeadline && daysLeft !== null && daysLeft >= 0 && (
                <span className="font-semibold text-white bg-[#E8590C] px-2.5 py-1 rounded-md tabular-nums">
                  {formatDaysRemainingLabel(daysLeft)}
                </span>
              )}
              {!announcement.isDeadline && announcement.dueDate && (
                <span className="font-medium text-[#5B2A86]">Faculty Event</span>
              )}
            </div>
            <h2
              id="announcement-detail-title"
              className="font-display text-lg sm:text-xl font-bold text-[#1F1530] leading-snug"
            >
              {announcement.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close announcement details"
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-1 flex items-center justify-center rounded-xl text-[#5E5172] hover:text-[#1F1530] hover:bg-[#EFE7F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 sm:px-6 py-5 overflow-y-auto space-y-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#5E5172] bg-[#FAF8FC] border border-[#EFE7F7] rounded-2xl p-3.5">
            <div className="flex items-center gap-2 text-[#1F1530] font-semibold">
              <CheckCircle2
                className="w-4 h-4 text-[#5B2A86] shrink-0"
                aria-hidden="true"
              />
              <span>{announcement.publisherName}</span>
            </div>
            <span aria-hidden="true">·</span>
            <span>{announcement.publisherRole}</span>
            <span aria-hidden="true">·</span>
            <span>
              Posted{' '}
              {formatRelativePosted(
                announcement.postedAt,
                announcement.postedLabel
              )}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5E5172]">
              Full Notice
            </h3>
            <p className="text-[15px] leading-relaxed text-[#1F1530]">
              {announcement.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {announcement.dueDate && (
              <div
                className={`rounded-2xl p-3.5 border ${
                  announcement.isDeadline
                    ? 'bg-[#EFE7F7]/70 border-[#E8590C]/30'
                    : 'bg-[#FAF8FC] border-[#EFE7F7]'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#5E5172] mb-1">
                  <Clock
                    className={`w-3.5 h-3.5 ${
                      announcement.isDeadline ? 'text-[#E8590C]' : 'text-[#5B2A86]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {announcement.isDeadline ? 'Submission / Cutoff Deadline' : 'Scheduled Date & Time'}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#1F1530]">
                  {formatFullDate(announcement.dueDate)}
                </p>
                <p
                  className={`text-xs font-semibold mt-0.5 tabular-nums ${
                    announcement.isDeadline ? 'text-[#E8590C]' : 'text-[#5B2A86]'
                  }`}
                >
                  {formatTimeOnly(announcement.dueDate)}
                  {daysLeft !== null && daysLeft >= 0
                    ? ` · ${formatDaysRemainingLabel(daysLeft)}`
                    : ''}
                </p>
              </div>
            )}

            <div className="rounded-2xl p-3.5 bg-[#FAF8FC] border border-[#EFE7F7]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5E5172] mb-1">
                <Users className="w-3.5 h-3.5 text-[#5B2A86]" aria-hidden="true" />
                <span>Target Audience</span>
              </div>
              <p className="text-sm font-bold text-[#1F1530]">
                {announcement.department}
              </p>
              <p className="text-xs text-[#5E5172] mt-0.5">
                {announcement.level === 'All Levels'
                  ? 'All undergraduate levels (100–500L)'
                  : `${announcement.level} level students`}
              </p>
            </div>

            {announcement.venue && (
              <div className="sm:col-span-2 rounded-2xl p-3.5 bg-[#FAF8FC] border border-[#EFE7F7] flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#5B2A86] shrink-0" aria-hidden="true" />
                <div>
                  <span className="text-xs font-semibold text-[#5E5172] block">
                    Location / Channel
                  </span>
                  <span className="text-sm font-semibold text-[#1F1530]">
                    {announcement.venue}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 border-t border-[#EFE7F7] bg-white flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          {announcement.dueDate ? (
            <button
              type="button"
              onClick={() => onViewInCalendar(announcement)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#5B2A86] hover:bg-[#48206C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] focus-visible:ring-offset-2"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View in Academic Calendar</span>
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#EFE7F7] hover:bg-[#E4D5F3] text-[#1F1530] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
