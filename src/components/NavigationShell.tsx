import {
  Bell,
  CalendarDays,
  Home,
  Newspaper,
  Plus,
  ShieldCheck,
  User,
} from 'lucide-react';
import { ReactNode } from 'react';
import { ScreenTab, StudentProfile } from '../types/compupulse';

interface NavigationShellProps {
  activeTab: ScreenTab;
  profile: StudentProfile;
  unreadCount: number;
  posterMode: boolean;
  onSelectTab: (tab: ScreenTab) => void;
  onOpenPublish: () => void;
  children: ReactNode;
}

const BOTTOM_NAV_ITEMS: Array<{
  id: ScreenTab;
  label: string;
  icon: typeof Home;
}> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'departments', label: 'Departments', icon: Newspaper },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'profile', label: 'Profile', icon: User },
];

export function NavigationShell({
  activeTab,
  profile,
  unreadCount,
  posterMode,
  onSelectTab,
  onOpenPublish,
  children,
}: NavigationShellProps) {
  const initial =
    profile.name.trim().charAt(0).toUpperCase() || 'S';

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F1530] flex flex-col md:flex-row">
      {/* Desktop Left Navigation Rail */}
      <aside className="hidden md:flex md:flex-col md:w-64 lg:w-72 md:fixed md:inset-y-0 bg-white border-r border-[#E5DCF0] p-5 justify-between z-30">
        <div className="space-y-6">
          <div>
            <button
              type="button"
              onClick={() => onSelectTab('home')}
              className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] rounded-lg"
            >
              <span className="font-display text-xl font-extrabold tracking-tight text-[#5B2A86]">
                CompuPulse
              </span>
              <span className="block text-xs text-[#5E5172] mt-0.5">
                One Faculty. One Platform.
              </span>
            </button>
          </div>

          <nav aria-label="Primary navigation" className="space-y-1">
            {BOTTOM_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] ${
                    isActive
                      ? 'bg-[#EFE7F7] text-[#5B2A86]'
                      : 'text-[#5E5172] hover:bg-[#FAF8FC] hover:text-[#1F1530]'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onSelectTab('notifications')}
              className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] ${
                activeTab === 'notifications'
                  ? 'bg-[#EFE7F7] text-[#5B2A86]'
                  : 'text-[#5E5172] hover:bg-[#FAF8FC] hover:text-[#1F1530]'
              }`}
            >
              <span className="flex items-center gap-3">
                <Bell className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Notifications</span>
              </span>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#E8590C] text-white text-[11px] font-bold tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>
          </nav>

          {posterMode && (
            <div className="pt-2 border-t border-[#EFE7F7]">
              <div className="rounded-2xl bg-[#EFE7F7] p-3.5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#5B2A86]">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Authorised Poster Mode</span>
                </div>
                <button
                  type="button"
                  onClick={onOpenPublish}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#5B2A86] hover:bg-[#48206C] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Publish Update</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className="flex items-center gap-3 p-2.5 rounded-2xl border border-[#EFE7F7] hover:border-[#5B2A86]/40 bg-[#FAF8FC] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86]"
        >
          <div className="w-10 h-10 rounded-xl bg-[#5B2A86] text-white font-display font-bold flex items-center justify-center shrink-0">
            {initial}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#1F1530] truncate">
              {profile.name}
            </p>
            <p className="text-xs text-[#5E5172] truncate">
              {profile.department} · {profile.level}L
            </p>
          </div>
        </button>
      </aside>

      {/* Mobile Sticky Compact Header */}
      <header className="md:hidden sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-[#EFE7F7] px-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="font-display text-lg font-extrabold tracking-tight text-[#5B2A86] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] rounded-md"
        >
          CompuPulse
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          {posterMode && (
            <button
              type="button"
              onClick={onOpenPublish}
              aria-label="Publish announcement"
              className="min-h-[40px] px-2.5 rounded-xl bg-[#EFE7F7] text-[#5B2A86] text-xs font-bold inline-flex items-center gap-1"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Post</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onSelectTab('notifications')}
            aria-label={`Notifications${
              unreadCount > 0 ? `, ${unreadCount} unread` : ''
            }`}
            className={`relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] ${
              activeTab === 'notifications'
                ? 'bg-[#EFE7F7] text-[#5B2A86]'
                : 'text-[#1F1530] hover:bg-[#EFE7F7]'
            }`}
          >
            <Bell className="w-5 h-5" aria-hidden="true" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E8590C] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label="Student profile"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86]"
          >
            <span className="w-9 h-9 rounded-full bg-[#5B2A86] text-white font-display text-sm font-bold flex items-center justify-center">
              {initial}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 md:pl-64 lg:pl-72 pb-24 md:pb-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7">
          {children}
        </div>
      </main>

      {/* Mobile Fixed Bottom Navigation (4 core tabs matching Group 29 PDF) */}
      <nav
        aria-label="Bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-[#E5DCF0] grid grid-cols-4 items-center px-1"
      >
        {BOTTOM_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] rounded-xl ${
                isActive ? 'text-[#5B2A86]' : 'text-[#5E5172]'
              }`}
            >
              <Icon
                className="w-5 h-5"
                strokeWidth={isActive ? 2.4 : 1.9}
                aria-hidden="true"
              />
              <span
                className={`text-[11px] tracking-tight ${
                  isActive ? 'font-bold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
