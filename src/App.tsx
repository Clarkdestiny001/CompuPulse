import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { AcademicCalendar } from './components/AcademicCalendar';
import { AnnouncementDetailModal } from './components/AnnouncementDetailModal';
import { DepartmentNews } from './components/DepartmentNews';
import { HomeDashboard } from './components/HomeDashboard';
import { NavigationShell } from './components/NavigationShell';
import { NotificationsScreen } from './components/NotificationsScreen';
import { PublishAnnouncementModal } from './components/PublishAnnouncementModal';
import { StudentProfileScreen } from './components/StudentProfile';
import {
  PublishAnnouncementInput,
  useCompuPulseStore,
} from './hooks/useCompuPulseStore';
import {
  Announcement,
  Department,
  NotificationItem,
  ScreenTab,
} from './types/compupulse';

export default function App() {
  const {
    profile,
    announcements,
    relevantAnnouncements,
    nearestDeadline,
    notifications,
    unreadCount,
    readAnnouncementIds,
    posterMode,
    setPosterMode,
    updateProfile,
    markAnnouncementRead,
    markNotificationRead,
    markAllNotificationsRead,
    publishAnnouncement,
    resetDemoData,
  } = useCompuPulseStore();

  const [activeTab, setActiveTab] = useState<ScreenTab>('home');
  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState<Announcement | null>(null);
  const [calendarFocusDateIso, setCalendarFocusDateIso] = useState<
    string | null
  >(null);
  const [isPublishOpen, setIsPublishOpen] = useState(false);
  const [publishDefaultDept, setPublishDefaultDept] = useState<Department>(
    profile.department
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const handleOpenAnnouncement = (announcement: Announcement) => {
    setSelectedAnnouncement(announcement);
    markAnnouncementRead(announcement.id);
  };

  const handleOpenNotification = (
    notification: NotificationItem,
    announcement: Announcement
  ) => {
    markNotificationRead(notification.id);
    markAnnouncementRead(announcement.id);
    setSelectedAnnouncement(announcement);
  };

  const handleViewInCalendar = (announcement: Announcement) => {
    setCalendarFocusDateIso(announcement.dueDate);
    setSelectedAnnouncement(null);
    setActiveTab('calendar');
  };

  const handleOpenCalendar = (dateIso?: string) => {
    if (dateIso) {
      setCalendarFocusDateIso(dateIso);
    }
    setActiveTab('calendar');
  };

  const handleOpenPublish = (dept?: Department) => {
    setPublishDefaultDept(dept ?? profile.department);
    setIsPublishOpen(true);
  };

  const handlePublish = (input: PublishAnnouncementInput) => {
    const created = publishAnnouncement(input);
    showToast(`Published "${created.title}"`);
  };

  return (
    <NavigationShell
      activeTab={activeTab}
      profile={profile}
      unreadCount={unreadCount}
      posterMode={posterMode}
      onSelectTab={(tab) => {
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }}
      onOpenPublish={() => handleOpenPublish()}
    >
      {activeTab === 'home' && (
        <HomeDashboard
          profile={profile}
          nearestDeadline={nearestDeadline}
          relevantAnnouncements={relevantAnnouncements}
          readAnnouncementIds={readAnnouncementIds}
          posterMode={posterMode}
          onSelectAnnouncement={handleOpenAnnouncement}
          onSeeAllDepartments={() => setActiveTab('departments')}
          onOpenCalendar={handleOpenCalendar}
          onOpenPublish={() => handleOpenPublish()}
        />
      )}

      {activeTab === 'departments' && (
        <DepartmentNews
          key={profile.department}
          announcements={announcements}
          defaultDepartment={profile.department}
          readAnnouncementIds={readAnnouncementIds}
          posterMode={posterMode}
          onSelectAnnouncement={handleOpenAnnouncement}
          onOpenPublish={(dept) => handleOpenPublish(dept)}
        />
      )}

      {activeTab === 'calendar' && (
        <AcademicCalendar
          announcements={announcements}
          profile={profile}
          initialFocusDateIso={calendarFocusDateIso}
          onSelectAnnouncement={handleOpenAnnouncement}
        />
      )}

      {activeTab === 'profile' && (
        <StudentProfileScreen
          profile={profile}
          posterMode={posterMode}
          unreadCount={unreadCount}
          onSaveProfile={(next) => {
            updateProfile(next);
            showToast('Profile preferences saved');
          }}
          onTogglePosterMode={(enabled) => {
            setPosterMode(enabled);
            showToast(
              enabled
                ? 'Authorised Poster Demo Mode enabled'
                : 'Authorised Poster Demo Mode turned off'
            );
          }}
          onOpenPublish={() => handleOpenPublish()}
          onOpenNotifications={() => setActiveTab('notifications')}
          onResetDemoData={() => {
            resetDemoData();
            showToast('Demonstration data reset to defaults');
          }}
        />
      )}

      {activeTab === 'notifications' && (
        <NotificationsScreen
          notifications={notifications}
          announcements={announcements}
          unreadCount={unreadCount}
          onOpenNotification={handleOpenNotification}
          onMarkAllRead={() => {
            markAllNotificationsRead();
            showToast('All notifications marked as read');
          }}
        />
      )}

      <AnnouncementDetailModal
        announcement={selectedAnnouncement}
        onClose={() => setSelectedAnnouncement(null)}
        onViewInCalendar={handleViewInCalendar}
      />

      <PublishAnnouncementModal
        isOpen={isPublishOpen}
        defaultDepartment={publishDefaultDept}
        onClose={() => setIsPublishOpen(false)}
        onPublish={handlePublish}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1F1530] text-white px-4 py-2.5 rounded-xl shadow-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 max-w-[90vw]"
        >
          <CheckCircle2
            className="w-4 h-4 text-[#EFE7F7] shrink-0"
            aria-hidden="true"
          />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </NavigationShell>
  );
}
