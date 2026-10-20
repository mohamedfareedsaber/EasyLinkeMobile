import type {
  BeneficiaryProfile,
  BeneficiaryRepository,
} from '@/domain/repositories/BeneficiaryRepository';

import { mockBeneficiary } from './mockBeneficiary';

/**
 * Demo implementation of BeneficiaryRepository.
 * Swap to ApiBeneficiaryRepository later without changing callers.
 */
export class MockBeneficiaryRepository implements BeneficiaryRepository {
  async getCurrentBeneficiary(): Promise<BeneficiaryProfile> {
    return mockBeneficiary;
  }
}
