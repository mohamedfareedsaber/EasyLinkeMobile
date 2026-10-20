import { MockAuthRepository } from './MockAuthRepository';
import { MockBeneficiaryRepository } from './MockBeneficiaryRepository';
import { MockHomeRepository } from './MockHomeRepository';

/**
 * Composition root for demo data layer.
 * Features should receive repositories from here (or a future DI container),
 * not construct API clients inside screens.
 */
export const mockRepositories = {
  beneficiary: new MockBeneficiaryRepository(),
  auth: new MockAuthRepository(),
  home: new MockHomeRepository(),
} as const;

export { mockBeneficiary } from './mockBeneficiary';
export { MockBeneficiaryRepository } from './MockBeneficiaryRepository';
export { MockAuthRepository } from './MockAuthRepository';
export { MockHomeRepository } from './MockHomeRepository';
export { mockHomeDashboard, mockActiveRequests } from './mockHomeDashboard';
