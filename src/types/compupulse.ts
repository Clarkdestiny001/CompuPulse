export type Department =
  | 'Computer Science'
  | 'Software Engineering'
  | 'Cyber Security'
  | 'Data Science'
  | 'Information Systems'
  | 'ICT';

export type TargetDepartment = Department | 'All Departments';

export type AnnouncementCategory =
  | 'Dues'
  | 'Registration'
  | 'Submissions'
  | 'Events';

export type CategoryFilter = 'All' | AnnouncementCategory;

export type AcademicLevel = '100' | '200' | '300' | '400' | '500';
export type TargetLevel = AcademicLevel | 'All Levels';

export type ScreenTab =
  | 'home'
  | 'departments'
  | 'calendar'
  | 'profile'
  | 'notifications';

export interface NotificationPreferences {
  departmentUpdates: boolean;
  deadlineReminders: boolean;
  duesAndRegistration: boolean;
  facultyEvents: boolean;
}

export interface StudentProfile {
  name: string;
  department: Department;
  level: AcademicLevel;
  preferences: NotificationPreferences;
}

export interface Announcement {
  id: string;
  title: string;
  description: string;
  category: AnnouncementCategory;
  department: TargetDepartment;
  level: TargetLevel;
  publisherName: string;
  publisherRole: string;
  postedAt: string; // ISO timestamp
  postedLabel: string; // Display fallback / relative label
  dueDate: string | null; // ISO date-time string for deadline or event start
  isDeadline: boolean; // True = urgent/action deadline; False = ordinary event/notice
  isFeatured?: boolean;
  venue?: string;
}

export type NotificationKind = 'announcement' | 'reminder';

export interface NotificationItem {
  id: string;
  announcementId: string;
  kind: NotificationKind;
  title: string;
  message: string;
  timestamp: string; // ISO timestamp
  read: boolean;
}
