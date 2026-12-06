import { ArrowRight, CalendarDays, Clock, Plus } from 'lucide-react';
import {
  formatDaysRemainingLabel,
  formatDueCompact,
  formatDueShort,
} from '../data/seedData';
import { Announcement, StudentProfile } from '../types/compupulse';
import { AnnouncementCard } from './AnnouncementCard';

interface HomeDashboardProps {
  profile: StudentProfile;
  nearestDeadline: {
    announcement: Announcement;
    daysLeft: number;
  } | null;
  relevantAnnouncements: Announcement[];
  readAnnouncementIds: string[];
  posterMode: boolean;
  onSelectAnnouncement: (announcement: Announcement) => void;
  onSeeAllDepartments: () => void;
  onOpenCalendar: (dateIso?: string) => void;
  onOpenPublish: () => void;
}

export function HomeDashboard({
  profile,
  nearestDeadline,
  relevantAnnouncements,
  readAnnouncementIds,
  posterMode,
  onSelectAnnouncement,
  onSeeAllDepartments,
  onOpenCalendar,
  onOpenPublish,
}: HomeDashboardProps) {
  const firstName = profile.name.trim().split(/\s+/)[0] || 'Student';

  const latestFeed = relevantAnnouncements.slice(0, 5);
  const upcomingCount = relevantAnnouncements.filter(
    (a) => a.dueDate !== null
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F1530]">
            Hi, {firstName}
          </h1>
          <div className="mt-2 inline-flex items-center gap-2 bg-[#EFE7F7] text-[#5B2A86] px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold">
            <span>{profile.department}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.level} level</span>
          </div>
        </div>

        {posterMode && (
          <button
            type="button"
            onClick={onOpenPublish}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#5B2A86] hover:bg-[#48206C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] focus-visible:ring-offset-2"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Post Announcement</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 flex flex-col">
          {nearestDeadline ? (
            <button
              type="button"
              onClick={() => onSelectAnnouncement(nearestDeadline.announcement)}
              className="w-full h-full text-left bg-[#EFE7F7] hover:bg-[#E7DBF5] border border-[#DECFF0] rounded-2xl p-5 sm:p-6 transition-colors flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] focus-visible:ring-offset-2"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#E8590C] tracking-wide">
                    Due soon
                  </span>
                  <span className="text-xs font-semibold text-[#5B2A86]">
                    {nearestDeadline.announcement.category}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#1F1530] leading-snug text-balance">
                  {nearestDeadline.announcement.title}
                </h2>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#DECFF0]">
                <div className="flex items-center gap-2 text-sm font-medium text-[#5E5172]">
                  <Clock className="w-4 h-4 text-[#5B2A86] shrink-0" aria-hidden="true" />
                  <span>
                    {nearestDeadline.announcement.dueDate
                      ? formatDueCompact(nearestDeadline.announcement.dueDate)
                      : 'Deadline approaching'}
                  </span>
                </div>

                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E8590C] text-white text-xs font-bold tabular-nums">
                  {formatDaysRemainingLabel(nearestDeadline.daysLeft)}
                </span>
              </div>
            </button>
          ) : (
            <div className="w-full h-full bg-[#EFE7F7] border border-[#DECFF0] rounded-2xl p-5 sm:p-6 flex flex-col justify-center">
              <span className="text-xs font-bold text-[#5B2A86]">All caught up</span>
              <h2 className="mt-1.5 font-display text-lg font-bold text-[#1F1530]">
                No upcoming deadlines for {profile.department} ({profile.level}L)
              </h2>
              <p className="mt-1 text-sm text-[#5E5172]">
                New departmental or faculty-wide deadlines will appear here automatically.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col">
          <button
            type="button"
            onClick={() =>
              onOpenCalendar(nearestDeadline?.announcement.dueDate ?? undefined)
            }
            className="w-full h-full text-left bg-white hover:border-[#5B2A86]/50 border border-[#E5DCF0] rounded-2xl p-5 sm:p-6 transition-colors flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] focus-visible:ring-offset-2"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[#5B2A86]">
                  Academic Calendar
                </span>
                <h2 className="mt-1.5 font-display text-lg font-bold text-[#1F1530]">
                  Deadlines & Faculty Events
                </h2>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#EFE7F7] text-[#5B2A86] flex items-center justify-center shrink-0">
                <CalendarDays className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 pt-3 border-t border-[#EFE7F7]">
              <span className="text-sm text-[#5E5172] tabular-nums">
                {upcomingCount} scheduled {upcomingCount === 1 ? 'item' : 'items'}
                {nearestDeadline?.announcement.dueDate
                  ? ` · Next ${formatDueShort(nearestDeadline.announcement.dueDate)}`
                  : ''}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#5B2A86] shrink-0">
                <span>Open</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        </div>
      </div>

      <section aria-labelledby="latest-announcements-heading" className="space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="latest-announcements-heading"
            className="font-display text-lg font-bold text-[#1F1530]"
          >
            Latest announcements
          </h2>
          <button
            type="button"
            onClick={onSeeAllDepartments}
            className="min-h-[44px] px-2 inline-flex items-center gap-1 text-sm font-semibold text-[#5B2A86] hover:text-[#48206C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] rounded-lg"
          >
            <span>See all</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {latestFeed.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {latestFeed.map((announcement) => (
              <AnnouncementCard
                key={announcement.id}
                announcement={announcement}
                onSelect={onSelectAnnouncement}
                isRead={readAnnouncementIds.includes(announcement.id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#E5DCF0] rounded-2xl p-6 text-center">
            <p className="text-sm font-semibold text-[#1F1530]">
              No notices yet for {profile.department} ({profile.level} level).
            </p>
            <p className="mt-1 text-xs text-[#5E5172]">
              Explore other departments in Department News or adjust your profile.
            </p>
          </div>
        )}
      </section>

      <p className="text-xs text-[#5E5172] pt-2">
        Demonstration preview · Sample Faculty of Computing notices shown for MVP evaluation, not official live registry records.
      </p>
    </div>
  );
}
