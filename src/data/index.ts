import { env } from '@/core/config/env';
import { ApiAuthRepository } from './api/ApiAuthRepository';
import { MockAuthRepository } from './mock/MockAuthRepository';
import { MockBeneficiaryRepository } from './mock/MockBeneficiaryRepository';
import { MockHomeRepository } from './mock/MockHomeRepository';

const apiAuthRepository = new ApiAuthRepository();
const mockAuthRepository = new MockAuthRepository();
const mockBeneficiaryRepository = new MockBeneficiaryRepository();
const mockHomeRepository = new MockHomeRepository();

export const repositories = {
  auth: env.isDemoMode ? mockAuthRepository : apiAuthRepository,
  beneficiary: mockBeneficiaryRepository,
  home: mockHomeRepository,
};

export { mockRepositories } from './mock';
export { ApiAuthRepository } from './api/ApiAuthRepository';
