import { Bell, CheckCheck, Clock, Megaphone } from 'lucide-react';
import { useState } from 'react';
import { formatRelativePosted } from '../data/seedData';
import { Announcement, NotificationItem } from '../types/compupulse';

interface NotificationsScreenProps {
  notifications: NotificationItem[];
  announcements: Announcement[];
  unreadCount: number;
  onOpenNotification: (
    notification: NotificationItem,
    announcement: Announcement
  ) => void;
  onMarkAllRead: () => void;
}

export function NotificationsScreen({
  notifications,
  announcements,
  unreadCount,
  onOpenNotification,
  onMarkAllRead,
}: NotificationsScreenProps) {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const visibleNotifications =
    filter === 'unread'
      ? notifications.filter((n) => !n.read)
      : notifications;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F1530]">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-[#5E5172]">
            Announcement alerts and deadline reminders for your department
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#EFE7F7] hover:bg-[#E4D5F3] text-[#5B2A86] text-sm font-semibold inline-flex items-center gap-2 transition-colors self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86]"
          >
            <CheckCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Mark all as read</span>
          </button>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <div
          className="inline-flex items-center p-1 bg-[#EFE7F7] rounded-xl"
          role="group"
          aria-label="Filter notifications"
        >
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filter === 'all'
                ? 'bg-white text-[#1F1530] shadow-xs'
                : 'text-[#5E5172] hover:text-[#1F1530]'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors tabular-nums ${
              filter === 'unread'
                ? 'bg-white text-[#1F1530] shadow-xs'
                : 'text-[#5E5172] hover:text-[#1F1530]'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </div>

      {visibleNotifications.length > 0 ? (
        <div className="space-y-3">
          {visibleNotifications.map((notif) => {
            const linked = announcements.find(
              (a) => a.id === notif.announcementId
            );
            if (!linked) return null;

            const isReminder = notif.kind === 'reminder';

            return (
              <button
                key={notif.id}
                type="button"
                onClick={() => onOpenNotification(notif, linked)}
                className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-colors flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A86] ${
                  notif.read
                    ? 'bg-white border-[#E5DCF0] hover:border-[#5B2A86]/40'
                    : 'bg-[#EFE7F7]/65 border-[#CBB4E6] hover:border-[#5B2A86]'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    isReminder
                      ? 'bg-[#FFF0E8] text-[#E8590C]'
                      : 'bg-[#5B2A86] text-white'
                  }`}
                >
                  {isReminder ? (
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Megaphone className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold ${
                        isReminder ? 'text-[#E8590C]' : 'text-[#5B2A86]'
                      }`}
                    >
                      {isReminder ? 'Deadline Reminder' : 'New Announcement'}
                    </span>

                    <div className="flex items-center gap-2 text-xs">
                      {!notif.read ? (
                        <span className="font-bold text-[#5B2A86]">Unread</span>
                      ) : (
                        <span className="text-[#5E5172]">Read</span>
                      )}
                      <span aria-hidden="true" className="text-[#5E5172]">
                        ·
                      </span>
                      <span className="text-[#5E5172]">
                        {formatRelativePosted(notif.timestamp)}
                      </span>
                    </div>
                  </div>

                  <h2
                    className={`mt-1 font-display text-[15px] leading-snug text-[#1F1530] ${
                      notif.read ? 'font-semibold' : 'font-bold'
                    }`}
                  >
                    {notif.title}
                  </h2>

                  <p className="mt-1 text-sm text-[#5E5172] line-clamp-2">
                    {notif.message}
                  </p>

                  <span className="mt-2 inline-block text-xs font-semibold text-[#5B2A86]">
                    Open notice · {linked.publisherName}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-[#E5DCF0] rounded-2xl p-8 text-center">
          <div className="w-11 h-11 rounded-2xl bg-[#EFE7F7] text-[#5B2A86] flex items-center justify-center mx-auto mb-3">
            <Bell className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="font-display text-base font-bold text-[#1F1530]">
            {filter === 'unread'
              ? 'No unread notifications'
              : 'No notifications yet'}
          </h3>
          <p className="mt-1 text-sm text-[#5E5172]">
            {filter === 'unread'
              ? 'You have opened or cleared all alerts for your department.'
              : 'Updates and deadline reminders will appear here as representatives post them.'}
          </p>
        </div>
      )}

      <p className="text-xs text-[#5E5172]">
        MVP demonstration mode · Notifications are generated and stored locally in-app to simulate faculty alerts without external push servers.
      </p>
    </div>
  );
}
