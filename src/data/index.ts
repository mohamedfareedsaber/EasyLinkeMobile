import { env } from '@/core/config/env';
import { ApiAuthRepository } from './api/ApiAuthRepository';
import { ApiClinicRepository } from './api/ApiClinicRepository';
import { ApiServicesRepository } from './api/ApiServicesRepository';
import { ApiReferralsRepository } from './api/ApiReferralsRepository';
import { ApiNotificationsRepository } from './api/ApiNotificationsRepository';

import { MockAuthRepository } from './mock/MockAuthRepository';
import { MockBeneficiaryRepository } from './mock/MockBeneficiaryRepository';
import { MockHomeRepository } from './mock/MockHomeRepository';

const apiAuthRepository = new ApiAuthRepository();
const apiClinicRepository = new ApiClinicRepository();
const apiServicesRepository = new ApiServicesRepository();
const apiReferralsRepository = new ApiReferralsRepository();
const apiNotificationsRepository = new ApiNotificationsRepository();

const mockAuthRepository = new MockAuthRepository();
const mockBeneficiaryRepository = new MockBeneficiaryRepository();
const mockHomeRepository = new MockHomeRepository();

export const repositories = {
  auth: env.isDemoMode ? mockAuthRepository : apiAuthRepository,
  clinic: apiClinicRepository,
  services: apiServicesRepository,
  referrals: apiReferralsRepository,
  notifications: apiNotificationsRepository,
  beneficiary: mockBeneficiaryRepository,
  home: mockHomeRepository,
};

export { mockRepositories } from './mock';
export { ApiAuthRepository } from './api/ApiAuthRepository';
export { ApiClinicRepository } from './api/ApiClinicRepository';
export { ApiServicesRepository } from './api/ApiServicesRepository';
export { ApiReferralsRepository } from './api/ApiReferralsRepository';
export { ApiNotificationsRepository } from './api/ApiNotificationsRepository';
