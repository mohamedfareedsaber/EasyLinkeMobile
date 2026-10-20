import type { HomeDashboard } from '@/domain/entities/HomeDashboard';
import type { HomeRepository } from '@/domain/repositories/HomeRepository';

import { mockHomeDashboard } from './mockHomeDashboard';

export class MockHomeRepository implements HomeRepository {
  async getDashboard(): Promise<HomeDashboard> {
    return mockHomeDashboard;
  }
}
