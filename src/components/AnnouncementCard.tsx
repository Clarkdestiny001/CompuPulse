import { CheckCircle2, Clock } from 'lucide-react';
import {
  calcDaysRemaining,
  formatDaysRemainingLabel,
  formatRelativePosted,
} from '../data/seedData';
import { Announcement } from '../types/compupulse';

interface AnnouncementCardProps {
  announcement: Announcement;
  onSelect: (announcement: Announcement) => void;
  showPreview?: boolean;
  isRead?: boolean;
}

export function AnnouncementCard({
  announcement,
  onSelect,
  showPreview = false,
  isRead = false,
}: AnnouncementCardProps) {
  const daysLeft =
    announcement.isDeadline && announcement.dueDate
      ? calcDaysRemaining(announcement.dueDate)
      : null;

  const isUrgent = daysLeft !== null && daysLeft >= 0 && daysLeft <= 5;

  return (
    <button
      type="button"
      onClick={() => onSelect(announcement)}
      className="w-full text-left bg-white border border-[#E5DCF0] hover:border-[#5B2A86]/45 rounded-2xl p-4 sm:p-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] focus-visible:ring-offset-2 active:scale-[0.995]"
    >
      <div className="flex items-center justify-between gap-3 mb-2">
        <span className="inline-block text-xs font-semibold text-[#5B2A86] bg-[#EFE7F7] px-2.5 py-1 rounded-md">
          {announcement.category}
        </span>

        {daysLeft !== null && daysLeft >= 0 && (
          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold tabular-nums ${
              isUrgent ? 'text-[#E8590C]' : 'text-[#5E5172]'
            }`}
          >
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{formatDaysRemainingLabel(daysLeft)}</span>
          </span>
        )}
      </div>

      <h3
        className={`font-display text-[15px] sm:text-base font-bold leading-snug text-[#1F1530] ${
          isRead ? 'opacity-85' : ''
        }`}
      >
        {announcement.title}
      </h3>

      {showPreview && (
        <p className="mt-1.5 text-sm text-[#5E5172] line-clamp-2 leading-relaxed">
          {announcement.description}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5E5172]">
        <span className="inline-flex items-center gap-1 font-medium text-[#1F1530]/80">
          <CheckCircle2
            className="w-3.5 h-3.5 text-[#5B2A86] shrink-0"
            aria-hidden="true"
          />
          <span>{announcement.publisherName}</span>
        </span>
        <span aria-hidden="true">·</span>
        <span>{formatRelativePosted(announcement.postedAt, announcement.postedLabel)}</span>
        {announcement.department !== 'All Departments' && (
          <>
            <span aria-hidden="true">·</span>
            <span>{announcement.department}</span>
          </>
        )}
      </div>
    </button>
  );
}
