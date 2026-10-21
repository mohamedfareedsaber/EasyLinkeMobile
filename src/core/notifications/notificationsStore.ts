import { create } from 'zustand';

import { repositories } from '@/data';
import { env } from '@/core/config/env';
import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';
import type { PatientNotification } from '@/data/api/ApiNotificationsRepository';

export type NotificationType = 'appointment' | 'request' | 'referral' | 'system';

export type AppNotification = {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  timestamp: string;
  read: boolean;
  category?: string;
  facilityName?: string | null;
  patientShareAmount?: number | null;
  paymentStatus?: string | null;
  createdAt: string;
};

type NotificationsState = {
  notifications: AppNotification[];
  unreadCount: number;
  isLoading: boolean;
  lastFetchedAt: string | null;
  fetchUnreadCount: () => Promise<number>;
  fetchNotifications: () => Promise<void>;
  pollSince: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  clearAll: () => void;
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read' | 'createdAt'>) => void;
};

function mapCategoryToType(category: string): NotificationType {
  if (category.startsWith('referral_')) return 'referral';
  if (category.startsWith('service_')) return 'request';
  if (category.includes('appointment')) return 'appointment';
  return 'system';
}

function formatRelativeTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);

    if (diffMinutes < 1) return 'الآن';
    if (diffMinutes < 60) return `منذ ${diffMinutes} دقيقة`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `منذ ${diffHours} ساعة`;
    return date.toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' });
  } catch {
    return dateString;
  }
}

function mapApiNotification(item: PatientNotification): AppNotification {
  return {
    id: item.id,
    title: item.title,
    message: item.body,
    type: mapCategoryToType(item.category),
    timestamp: formatRelativeTime(item.createdAt),
    read: item.isRead,
    category: item.category,
    facilityName: item.facilityName,
    patientShareAmount: item.patientShareAmount,
    paymentStatus: item.paymentStatus,
    createdAt: item.createdAt,
  };
}

export const useNotificationsStore = create<NotificationsState>((set, get) => ({
  notifications: [],
  unreadCount: 0,
  isLoading: false,
  lastFetchedAt: null,

  fetchUnreadCount: async () => {
    const sessionToken = useAuthSessionStore.getState().sessionToken;
    if (env.isDemoMode || sessionToken === 'demo-session-token') {
      return get().unreadCount;
    }

    try {
      const data = await repositories.notifications.getUnreadCount();
      set({ unreadCount: data.unreadCount });
      return data.unreadCount;
    } catch {
      return get().unreadCount;
    }
  },

  fetchNotifications: async () => {
    const sessionToken = useAuthSessionStore.getState().sessionToken;
    if (env.isDemoMode || sessionToken === 'demo-session-token') {
      set({
        notifications: [
          {
            id: 'notif-demo-1',
            title: 'مرحباً بك في تطبيق تأميني',
            message: 'تم تفعيل حسابك التجريبي بنجاح، يمكنك استعراض كافة الخدمات والطلبات الطبية.',
            type: 'system',
            timestamp: 'الآن',
            read: false,
            createdAt: new Date().toISOString(),
          },
          {
            id: 'notif-demo-2',
            title: 'تصريح إحالة معتمد',
            message: 'تم اعتماد تصريح الإحالة إلى مستشفى السلام الدولي التخصصي بنجاح.',
            type: 'referral',
            timestamp: 'منذ ساعتين',
            read: true,
            createdAt: new Date(Date.now() - 7200000).toISOString(),
          },
        ],
        unreadCount: 1,
        isLoading: false,
      });
      return;
    }

    set({ isLoading: true });
    try {
      const data = await repositories.notifications.getNotifications({
        page: 1,
        pageSize: 30,
      });

      const mapped = data.items.map(mapApiNotification);
      const latestItem = mapped[0];

      set({
        notifications: mapped,
        unreadCount: data.unreadCount,
        isLoading: false,
        lastFetchedAt: latestItem?.createdAt || new Date().toISOString(),
      });
    } catch {
      set({ isLoading: false });
    }
  },

  pollSince: async () => {
    const sessionToken = useAuthSessionStore.getState().sessionToken;
    if (env.isDemoMode || sessionToken === 'demo-session-token') return;

    const { lastFetchedAt, notifications } = get();
    try {
      const data = await repositories.notifications.getNotifications({
        since: lastFetchedAt || undefined,
        page: 1,
        pageSize: 20,
      });

      if (data.items.length > 0) {
        const newItems = data.items.map(mapApiNotification);
        const existingIds = new Set(notifications.map((n) => n.id));
        const filteredNew = newItems.filter((n) => !existingIds.has(n.id));

        if (filteredNew.length > 0) {
          set({
            notifications: [...filteredNew, ...notifications],
            unreadCount: data.unreadCount,
            lastFetchedAt: filteredNew[0].createdAt,
          });
        }
      } else {
        set({ unreadCount: data.unreadCount });
      }
    } catch {
      // Ignore background poll errors
    }
  },

  markAsRead: async (id: string) => {
    // Optimistic local update
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    }));

    try {
      await repositories.notifications.markAsRead(id);
    } catch {
      // Background retry could be added if needed
    }
  },

  markAllAsRead: async () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    }));

    try {
      await repositories.notifications.markAllAsRead();
    } catch {
      // Fail silently
    }
  },

  clearAll: () => {
    set({ notifications: [], unreadCount: 0 });
  },

  addNotification: (notification) => {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: notification.title,
      message: notification.message,
      type: notification.type,
      timestamp: 'الآن',
      read: false,
      createdAt: new Date().toISOString(),
      category: notification.category,
      facilityName: notification.facilityName,
      patientShareAmount: notification.patientShareAmount,
      paymentStatus: notification.paymentStatus,
    };
    set((state) => ({
      notifications: [newNotif, ...state.notifications],
      unreadCount: state.unreadCount + 1,
    }));
  },
}));
