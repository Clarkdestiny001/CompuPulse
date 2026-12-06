import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  calcDaysRemaining,
  createSeedAnnouncements,
  createSeedNotifications,
  DEFAULT_PROFILE,
  formatDaysRemainingLabel,
  isAnnouncementRelevantToStudent,
} from '../data/seedData';
import {
  Announcement,
  AnnouncementCategory,
  NotificationItem,
  StudentProfile,
  TargetDepartment,
  TargetLevel,
} from '../types/compupulse';

const STORAGE_KEYS = {
  PROFILE: 'compupulse_profile_v1',
  ANNOUNCEMENTS: 'compupulse_announcements_v1',
  NOTIFICATIONS: 'compupulse_notifications_v1',
  READ_ANNOUNCEMENTS: 'compupulse_read_announcements_v1',
  POSTER_MODE: 'compupulse_poster_mode_v1',
};

function safeLoad<T>(key: string, fallback: () => T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback();
    return JSON.parse(raw) as T;
  } catch {
    return fallback();
  }
}

export interface PublishAnnouncementInput {
  title: string;
  description: string;
  category: AnnouncementCategory;
  department: TargetDepartment;
  level: TargetLevel;
  publisherName: string;
  publisherRole: string;
  dueDate: string | null;
  isDeadline: boolean;
  isFeatured: boolean;
  venue?: string;
}

export function useCompuPulseStore() {
  const [profile, setProfile] = useState<StudentProfile>(() =>
    safeLoad(STORAGE_KEYS.PROFILE, () => DEFAULT_PROFILE)
  );

  const [announcements, setAnnouncements] = useState<Announcement[]>(() =>
    safeLoad(STORAGE_KEYS.ANNOUNCEMENTS, createSeedAnnouncements)
  );

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const initialAnnouncements = safeLoad(
      STORAGE_KEYS.ANNOUNCEMENTS,
      createSeedAnnouncements
    );
    return safeLoad(STORAGE_KEYS.NOTIFICATIONS, () =>
      createSeedNotifications(initialAnnouncements)
    );
  });

  const [readAnnouncementIds, setReadAnnouncementIds] = useState<string[]>(() =>
    safeLoad(STORAGE_KEYS.READ_ANNOUNCEMENTS, () => [])
  );

  const [posterMode, setPosterMode] = useState<boolean>(() =>
    safeLoad(STORAGE_KEYS.POSTER_MODE, () => false)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.ANNOUNCEMENTS,
        JSON.stringify(announcements)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [announcements]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.NOTIFICATIONS,
        JSON.stringify(notifications)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [notifications]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.READ_ANNOUNCEMENTS,
        JSON.stringify(readAnnouncementIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [readAnnouncementIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.POSTER_MODE,
        JSON.stringify(posterMode)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [posterMode]);

  const relevantAnnouncements = useMemo(() => {
    return announcements
      .filter((item) =>
        isAnnouncementRelevantToStudent(item, profile.department, profile.level)
      )
      .sort(
        (a, b) =>
          new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
      );
  }, [announcements, profile.department, profile.level]);

  const nearestDeadline = useMemo(() => {
    const upcoming = relevantAnnouncements
      .filter((item) => item.isDeadline && item.dueDate !== null)
      .map((item) => ({
        announcement: item,
        daysLeft: calcDaysRemaining(item.dueDate as string),
        dueTimeMs: new Date(item.dueDate as string).getTime(),
      }))
      .filter((entry) => entry.daysLeft >= 0)
      .sort((a, b) => a.dueTimeMs - b.dueTimeMs);

    return upcoming[0] ?? null;
  }, [relevantAnnouncements]);

  const relevantNotifications = useMemo(() => {
    return notifications
      .filter((notif) => {
        const linked = announcements.find((a) => a.id === notif.announcementId);
        if (!linked) return false;
        return isAnnouncementRelevantToStudent(
          linked,
          profile.department,
          profile.level
        );
      })
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
  }, [notifications, announcements, profile.department, profile.level]);

  const unreadCount = useMemo(
    () => relevantNotifications.filter((n) => !n.read).length,
    [relevantNotifications]
  );

  const updateProfile = useCallback((nextProfile: StudentProfile) => {
    setProfile(nextProfile);
  }, []);

  const markAnnouncementRead = useCallback((announcementId: string) => {
    setReadAnnouncementIds((prev) =>
      prev.includes(announcementId) ? prev : [...prev, announcementId]
    );
    setNotifications((prev) =>
      prev.map((n) =>
        n.announcementId === announcementId ? { ...n, read: true } : n
      )
    );
  }, []);

  const markNotificationRead = useCallback((notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const publishAnnouncement = useCallback(
    (input: PublishAnnouncementInput): Announcement => {
      const nowIso = new Date().toISOString();
      const newId = `ann-${Date.now()}`;

      const created: Announcement = {
        id: newId,
        title: input.title.trim(),
        description: input.description.trim(),
        category: input.category,
        department: input.department,
        level: input.level,
        publisherName: input.publisherName.trim(),
        publisherRole: input.publisherRole.trim() || 'Authorised Representative',
        postedAt: nowIso,
        postedLabel: 'Just now',
        dueDate: input.dueDate,
        isDeadline: input.isDeadline,
        isFeatured: input.isFeatured,
        venue: input.venue?.trim() || undefined,
      };

      setAnnouncements((prev) => {
        const cleaned = input.isFeatured
          ? prev.map((a) =>
              a.department === input.department ? { ...a, isFeatured: false } : a
            )
          : prev;
        return [created, ...cleaned];
      });

      const prefs = profile.preferences;
      const categoryEnabled =
        created.category === 'Dues' || created.category === 'Registration'
          ? prefs.duesAndRegistration
          : created.category === 'Events'
          ? prefs.facultyEvents
          : prefs.departmentUpdates;

      const reminderCategoryEnabled =
        created.category === 'Dues' || created.category === 'Registration'
          ? prefs.duesAndRegistration
          : created.category === 'Events'
          ? prefs.facultyEvents
          : true;

      const newNotifications: NotificationItem[] = [];

      if (categoryEnabled) {
        newNotifications.push({
          id: `notif-${Date.now()}-a`,
          announcementId: newId,
          kind: 'announcement',
          title: `${created.publisherName} posted a ${created.category} update`,
          message: created.title,
          timestamp: nowIso,
          read: false,
        });
      }

      if (
        created.isDeadline &&
        created.dueDate &&
        prefs.deadlineReminders &&
        reminderCategoryEnabled
      ) {
        const days = calcDaysRemaining(created.dueDate);
        if (days >= 0 && days <= 7) {
          newNotifications.push({
            id: `notif-${Date.now()}-r`,
            announcementId: newId,
            kind: 'reminder',
            title: `Deadline alert (${formatDaysRemainingLabel(days)}): ${created.title}`,
            message: `${created.department} · ${created.level === 'All Levels' ? 'All levels' : `${created.level} level`}`,
            timestamp: nowIso,
            read: false,
          });
        }
      }

      if (newNotifications.length > 0) {
        setNotifications((prev) => [...newNotifications, ...prev]);
      }

      return created;
    },
    [profile.preferences]
  );

  const resetDemoData = useCallback(() => {
    const freshAnnouncements = createSeedAnnouncements();
    const freshNotifications = createSeedNotifications(freshAnnouncements);
    setProfile(DEFAULT_PROFILE);
    setAnnouncements(freshAnnouncements);
    setNotifications(freshNotifications);
    setReadAnnouncementIds([]);
    setPosterMode(false);
    try {
      Object.values(STORAGE_KEYS).forEach((k) => window.localStorage.removeItem(k));
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    profile,
    announcements,
    relevantAnnouncements,
    nearestDeadline,
    notifications: relevantNotifications,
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
  };
}
