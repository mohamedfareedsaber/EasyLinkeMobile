import { create } from 'zustand';

export type NotificationType = 'appointment' | 'request' | 'referral' | 'system';

export type AppNotification = {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  timestamp: string;
  read: boolean;
};

type NotificationsState = {
  notifications: AppNotification[];
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
};

const initialNotifications: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'تم اعتماد الموافقة الطبية',
    message: 'صدرت موافقة الهيئة على طلب رنين مغناطيسي على مفصل الركبة (UHIA-REQ-2026-10482). يمكنك التوجه لمركز النيل للأشعة.',
    type: 'referral',
    timestamp: 'اليوم 02:40 م',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'تذكير بموعد جلسة علاج طبيعي',
    message: 'لديك جلسة علاج طبيعي وتأهيل كتف قادمة بمستشفى التضامن التخصصي يوم 22 أكتوبر الساعة 10:00 ص.',
    type: 'appointment',
    timestamp: 'أمس 06:15 م',
    read: true,
  },
  {
    id: 'notif-3',
    title: 'جاهزية نتائج التحاليل المخبرية',
    message: 'تم إيداع نتائج تحاليل وظائف الكبد والكلى بالسجل الطبي الموحد ويمكن لطبيب الأسرة الاطلاع عليها.',
    type: 'request',
    timestamp: '14 أكتوبر 2026',
    read: true,
  },
];

export const useNotificationsStore = create<NotificationsState>((set) => ({
  notifications: initialNotifications,

  addNotification: ({ title, message, type }) => {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      timestamp: 'الآن',
      read: false,
    };
    set((state) => ({
      notifications: [newNotif, ...state.notifications],
    }));
  },

  markAsRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  },

  markAllAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    }));
  },

  clearAll: () => {
    set({ notifications: [] });
  },
}));
