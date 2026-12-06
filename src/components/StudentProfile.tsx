import {
  AlertTriangle,
  Bell,
  Check,
  RotateCcw,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { ACADEMIC_LEVELS, DEPARTMENTS } from '../data/seedData';
import {
  AcademicLevel,
  Department,
  NotificationPreferences,
  StudentProfile,
} from '../types/compupulse';

interface StudentProfileProps {
  profile: StudentProfile;
  posterMode: boolean;
  unreadCount: number;
  onSaveProfile: (nextProfile: StudentProfile) => void;
  onTogglePosterMode: (enabled: boolean) => void;
  onOpenPublish: () => void;
  onOpenNotifications: () => void;
  onResetDemoData: () => void;
}

export function StudentProfileScreen({
  profile,
  posterMode,
  unreadCount,
  onSaveProfile,
  onTogglePosterMode,
  onOpenPublish,
  onOpenNotifications,
  onResetDemoData,
}: StudentProfileProps) {
  const [name, setName] = useState(profile.name);
  const [department, setDepartment] = useState<Department>(profile.department);
  const [level, setLevel] = useState<AcademicLevel>(profile.level);
  const [preferences, setPreferences] = useState<NotificationPreferences>(
    profile.preferences
  );
  const [nameError, setNameError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    setName(profile.name);
    setDepartment(profile.department);
    setLevel(profile.level);
  }, [profile.name, profile.department, profile.level]);

  useEffect(() => {
    setPreferences(profile.preferences);
  }, [profile.preferences]);

  useEffect(() => {
    if (!showResetConfirm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowResetConfirm(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showResetConfirm]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setNameError('Please enter your name (at least 2 characters).');
      return;
    }
    setNameError('');
    onSaveProfile({
      name: trimmed,
      department,
      level,
      preferences,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleTogglePref = (key: keyof NotificationPreferences) => {
    const nextPrefs = { ...preferences, [key]: !preferences[key] };
    setPreferences(nextPrefs);
    onSaveProfile({
      ...profile,
      preferences: nextPrefs,
    });
  };

  const initials =
    profile.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'S';

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-[#5B2A86] text-white font-display font-bold text-xl flex items-center justify-center shrink-0">
            {initials}
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F1530]">
              Student Profile
            </h1>
            <p className="text-sm text-[#5E5172]">
              {profile.department} · {profile.level} level
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenNotifications}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#EFE7F7] hover:bg-[#E4D5F3] text-[#5B2A86] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            In-App Notifications{unreadCount > 0 ? ` (${unreadCount} unread)` : ''}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-[#E5DCF0] rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div>
            <h2 className="font-display text-lg font-bold text-[#1F1530]">
              Academic Details
            </h2>
            <p className="text-xs text-[#5E5172] mt-0.5">
              Changing your department or level updates your Home Dashboard, Due Soon card, and relevant calendar alerts.
            </p>
          </div>

          <div>
            <label
              htmlFor="student-name"
              className="block text-sm font-semibold text-[#1F1530] mb-1.5"
            >
              Student Name
            </label>
            <input
              id="student-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError) setNameError('');
              }}
              placeholder="e.g., Divine Okukpe"
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D7CBE8] bg-white text-[#1F1530] text-sm focus:outline-none focus:ring-2 focus:ring-[#5B2A86] focus:border-transparent"
            />
            {nameError && (
              <p className="mt-1.5 text-xs font-semibold text-[#E8590C]">
                {nameError}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="student-department"
                className="block text-sm font-semibold text-[#1F1530] mb-1.5"
              >
                Department
              </label>
              <select
                id="student-department"
                value={department}
                onChange={(e) => setDepartment(e.target.value as Department)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D7CBE8] bg-white text-[#1F1530] text-sm focus:outline-none focus:ring-2 focus:ring-[#5B2A86] focus:border-transparent"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="student-level"
                className="block text-sm font-semibold text-[#1F1530] mb-1.5"
              >
                Academic Level
              </label>
              <select
                id="student-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as AcademicLevel)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D7CBE8] bg-white text-[#1F1530] text-sm focus:outline-none focus:ring-2 focus:ring-[#5B2A86] focus:border-transparent"
              >
                {ACADEMIC_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl} level
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#5B2A86] hover:bg-[#48206C] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] focus-visible:ring-offset-2"
            >
              <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Save Profile</span>
            </button>

            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B2A86]">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Saved locally</span>
              </span>
            )}
          </div>
        </form>

        <div className="lg:col-span-5 space-y-5">
          <section className="bg-white border border-[#E5DCF0] rounded-2xl p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#1F1530]">
                Notification Preferences
              </h2>
              <p className="text-xs text-[#5E5172] mt-0.5">
                Choose which in-app alerts you receive when notices are published.
              </p>
            </div>

            <div className="divide-y divide-[#EFE7F7]">
              {[
                {
                  key: 'departmentUpdates' as const,
                  title: 'Department updates',
                  desc: 'Instant alerts for your department & level',
                },
                {
                  key: 'deadlineReminders' as const,
                  title: 'Deadline reminders',
                  desc: 'Urgent reminders before due dates',
                },
                {
                  key: 'duesAndRegistration' as const,
                  title: 'Dues & registration',
                  desc: 'Faculty levies and signed course form notices',
                },
                {
                  key: 'facultyEvents' as const,
                  title: 'Orientation & events',
                  desc: 'Seminars, town halls, and departmental talks',
                },
              ].map((pref) => {
                const enabled = preferences[pref.key];
                return (
                  <div
                    key={pref.key}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1F1530]">
                        {pref.title}
                      </p>
                      <p className="text-xs text-[#5E5172]">{pref.desc}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={pref.title}
                      onClick={() => handleTogglePref(pref.key)}
                      className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] focus-visible:ring-offset-2 ${
                        enabled ? 'bg-[#5B2A86]' : 'bg-[#D7CBE8]'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-xs transition-transform ${
                          enabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-[#EFE7F7] border border-[#DECFF0] rounded-2xl p-5 sm:p-6 space-y-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <ShieldCheck
                  className="w-5 h-5 text-[#5B2A86] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-display text-base font-bold text-[#1F1530]">
                    Authorised Poster Demo Mode
                  </h2>
                  <p className="text-xs text-[#5E5172] mt-0.5 leading-relaxed">
                    Demonstrate how lecturers, HODs, faculty officers, and class reps publish a verified notice once and update student feeds and the calendar.
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={posterMode}
                aria-label="Toggle Authorised Poster Demo Mode"
                onClick={() => onTogglePosterMode(!posterMode)}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] focus-visible:ring-offset-2 ${
                  posterMode ? 'bg-[#5B2A86]' : 'bg-[#CBB4E6]'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-xs transition-transform ${
                    posterMode ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {posterMode && (
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenPublish}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#5B2A86] hover:bg-[#48206C] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86]"
                >
                  Create & Publish New Announcement
                </button>

                <button
                  type="button"
                  onClick={() => setShowResetConfirm(true)}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-[#D7CBE8] bg-white hover:bg-[#FAF8FC] text-xs font-semibold text-[#5E5172] hover:text-[#1F1530] inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Demo Data</span>
                </button>
              </div>
            )}
          </section>
        </div>
      </div>

      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F1530]/50 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-confirm-title"
          onClick={() => setShowResetConfirm(false)}
        >
          <div
            className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E5DCF0] shadow-xl p-5 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFF0E8] text-[#E8590C] flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="reset-confirm-title"
                    className="font-display text-base sm:text-lg font-bold text-[#1F1530]"
                  >
                    Reset local demo data?
                  </h2>
                  <p className="mt-1 text-sm text-[#5E5172] leading-relaxed">
                    This will permanently reset all local demo data in your browser, including custom announcements, profile changes, notifications, and read states, restoring the original sample dataset.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                aria-label="Cancel reset"
                className="min-h-[40px] min-w-[40px] -mr-2 -mt-1 flex items-center justify-center rounded-xl text-[#5E5172] hover:bg-[#EFE7F7] hover:text-[#1F1530]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#EFE7F7] hover:bg-[#E4D5F3] text-[#1F1530] text-sm font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowResetConfirm(false);
                  onResetDemoData();
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#E8590C] hover:bg-[#D14E08] text-white text-sm font-semibold transition-colors"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
