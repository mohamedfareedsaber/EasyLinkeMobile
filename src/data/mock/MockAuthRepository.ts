import type {
  AuthRepository,
  AuthSession,
  LoginCredentials,
} from '@/domain/repositories/AuthRepository';

import { mockBeneficiary } from './mockBeneficiary';

/**
 * Demo auth: accepts the screenshot credentials or the dedicated demo button.
 * Replace with ApiAuthRepository when backend JWT/OTP is ready.
 */
export class MockAuthRepository implements AuthRepository {
  async loginWithCredentials(credentials: LoginCredentials): Promise<AuthSession> {
    const normalizedBenefit = credentials.benefitNumber.trim().toUpperCase();
    const normalizedNationalId = credentials.nationalId.trim();

    const matchesDemoBeneficiary =
      normalizedBenefit === mockBeneficiary.benefitNumber.toUpperCase() &&
      normalizedNationalId === mockBeneficiary.nationalId;

    if (!matchesDemoBeneficiary) {
      throw new Error('INVALID_CREDENTIALS');
    }

    return this.buildSession();
  }

  async loginWithDemoAccount(): Promise<AuthSession> {
    return this.buildSession();
  }

  private buildSession(): AuthSession {
    return {
      sessionToken: 'demo-session-token',
      beneficiary: mockBeneficiary,
    };
  }
}
