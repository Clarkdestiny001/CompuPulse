import { CheckCircle2, Clock, FileText, Plus } from 'lucide-react';
import { useState } from 'react';
import {
  CATEGORIES,
  DEPARTMENTS,
  calcDaysRemaining,
  formatDaysRemainingLabel,
  formatRelativePosted,
} from '../data/seedData';
import {
  Announcement,
  CategoryFilter,
  Department,
} from '../types/compupulse';
import { AnnouncementCard } from './AnnouncementCard';

interface DepartmentNewsProps {
  announcements: Announcement[];
  defaultDepartment: Department;
  readAnnouncementIds: string[];
  posterMode: boolean;
  onSelectAnnouncement: (announcement: Announcement) => void;
  onOpenPublish: (department: Department) => void;
}

const FILTER_OPTIONS: CategoryFilter[] = ['All', ...CATEGORIES];

export function DepartmentNews({
  announcements,
  defaultDepartment,
  readAnnouncementIds,
  posterMode,
  onSelectAnnouncement,
  onOpenPublish,
}: DepartmentNewsProps) {
  const [selectedDepartment, setSelectedDepartment] =
    useState<Department>(defaultDepartment);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');

  const deptAnnouncements = announcements
    .filter(
      (a) =>
        a.department === selectedDepartment ||
        a.department === 'All Departments'
    )
    .sort(
      (a, b) =>
        new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
    );

  const featuredAnnouncement =
    deptAnnouncements.find(
      (a) => a.isFeatured && a.department === selectedDepartment
    ) ??
    deptAnnouncements.find((a) => a.department === selectedDepartment) ??
    deptAnnouncements[0] ??
    null;

  const filteredList = deptAnnouncements.filter((a) => {
    if (featuredAnnouncement && a.id === featuredAnnouncement.id && selectedCategory === 'All') {
      return false;
    }
    if (selectedCategory === 'All') return true;
    return a.category === selectedCategory;
  });

  const featuredDaysLeft =
    featuredAnnouncement?.isDeadline && featuredAnnouncement.dueDate
      ? calcDaysRemaining(featuredAnnouncement.dueDate)
      : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F1530]">
            Department News
          </h1>
          <p className="mt-1 text-sm text-[#5E5172]">
            Verified updates across all six Faculty of Computing departments
          </p>
        </div>

        {posterMode && (
          <button
            type="button"
            onClick={() => onOpenPublish(selectedDepartment)}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#5B2A86] hover:bg-[#48206C] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] focus-visible:ring-offset-2"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Post to {selectedDepartment}</span>
          </button>
        )}
      </div>

      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
        role="tablist"
        aria-label="Departments"
      >
        {DEPARTMENTS.map((dept) => {
          const active = dept === selectedDepartment;
          return (
            <button
              key={dept}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedDepartment(dept)}
              className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] ${
                active
                  ? 'bg-[#5B2A86] text-white'
                  : 'bg-[#EFE7F7] text-[#1F1530] hover:bg-[#E4D5F3]'
              }`}
            >
              {dept}
            </button>
          );
        })}
      </div>

      {featuredAnnouncement && (
        <button
          type="button"
          onClick={() => onSelectAnnouncement(featuredAnnouncement)}
          className="w-full text-left bg-[#5B2A86] hover:bg-[#502477] text-white rounded-2xl p-5 sm:p-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] focus-visible:ring-offset-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="inline-block text-xs font-semibold bg-white/15 text-white px-2.5 py-1 rounded-md">
              Featured · {featuredAnnouncement.category}
            </span>

            {featuredDaysLeft !== null && featuredDaysLeft >= 0 && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#E8590C] text-white px-2.5 py-1 rounded-md tabular-nums">
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{formatDaysRemainingLabel(featuredDaysLeft)}</span>
              </span>
            )}
          </div>

          <h2 className="font-display text-lg sm:text-xl font-bold leading-snug text-white">
            {featuredAnnouncement.title}
          </h2>

          <p className="mt-2 text-sm text-white/85 line-clamp-2 leading-relaxed">
            {featuredAnnouncement.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/80">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{featuredAnnouncement.publisherName}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {formatRelativePosted(
                featuredAnnouncement.postedAt,
                featuredAnnouncement.postedLabel
              )}
            </span>
            {featuredAnnouncement.department === 'All Departments' && (
              <>
                <span aria-hidden="true">·</span>
                <span>Faculty-wide</span>
              </>
            )}
          </div>
        </button>
      )}

      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        role="group"
        aria-label="Filter updates by category"
      >
        {FILTER_OPTIONS.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] ${
                active
                  ? 'bg-[#1F1530] text-white border-[#1F1530]'
                  : 'bg-white text-[#5E5172] border-[#E5DCF0] hover:border-[#5B2A86]/40 hover:text-[#1F1530]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filteredList.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredList.map((announcement) => (
            <AnnouncementCard
              key={announcement.id}
              announcement={announcement}
              onSelect={onSelectAnnouncement}
              showPreview
              isRead={readAnnouncementIds.includes(announcement.id)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-[#E5DCF0] rounded-2xl p-8 text-center">
          <div className="w-11 h-11 rounded-2xl bg-[#EFE7F7] text-[#5B2A86] flex items-center justify-center mx-auto mb-3">
            <FileText className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="font-display text-base font-bold text-[#1F1530]">
            No {selectedCategory === 'All' ? '' : `${selectedCategory} `}updates for{' '}
            {selectedDepartment}
          </h3>
          <p className="mt-1 text-sm text-[#5E5172]">
            Try selecting All categories or switch to another department tab above.
          </p>
          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-4 min-h-[44px] px-4 py-2 rounded-xl bg-[#EFE7F7] hover:bg-[#E4D5F3] text-[#5B2A86] text-sm font-semibold transition-colors"
            >
              Show all categories
            </button>
          )}
        </div>
      )}
    </div>
  );
}
