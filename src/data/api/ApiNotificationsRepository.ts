import { apiClient } from '@/core/api/apiClient';

export type NotificationCategory =
  | 'service_added'
  | 'service_approved'
  | 'service_rejected'
  | 'service_cancelled'
  | 'referral_approved'
  | 'referral_rejected'
  | 'referral_accepted'
  | 'referral_expiring'
  | string;

export type PatientNotification = {
  id: string;
  category: NotificationCategory;
  title: string;
  body: string;
  sourceType: string | null;
  sourceId: string | null;
  facilityName: string | null;
  paymentStatus: string | null;
  patientShareAmount: number | null;
  validUntil: string | null;
  isRead: boolean;
  createdAt: string;
};

export type PaginatedNotifications = {
  items: PatientNotification[];
  unreadCount: number;
  page: number;
  pageSize: number;
  totalCount: number;
  pollAfterSeconds?: number;
};

export type UnreadCountResult = {
  unreadCount: number;
  pollAfterSeconds: number;
};

export class ApiNotificationsRepository {
  async getNotifications(params?: {
    page?: number;
    pageSize?: number;
    unreadOnly?: boolean;
    since?: string;
  }): Promise<PaginatedNotifications> {
    const response = await apiClient.get<PaginatedNotifications>(
      '/api/v1/patient-app/notifications',
      {
        params: {
          page: params?.page ?? 1,
          pageSize: params?.pageSize ?? 20,
          unreadOnly: params?.unreadOnly,
          since: params?.since,
        },
      }
    );
    return response.data;
  }

  async getUnreadCount(): Promise<UnreadCountResult> {
    const response = await apiClient.get<UnreadCountResult>(
      '/api/v1/patient-app/notifications/unread-count'
    );
    return response.data;
  }

  async markAsRead(notificationId: string): Promise<void> {
    await apiClient.post(
      `/api/v1/patient-app/notifications/${encodeURIComponent(notificationId)}/read`
    );
  }

  async markAllAsRead(): Promise<void> {
    await apiClient.post('/api/v1/patient-app/notifications/read-all');
  }
}
