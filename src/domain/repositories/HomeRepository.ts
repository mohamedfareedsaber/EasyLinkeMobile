import type { HomeDashboard } from '@/domain/entities/HomeDashboard';

/** Port for Home dashboard data (mock now, API later). */
export interface HomeRepository {
  getDashboard(): Promise<HomeDashboard>;
}
