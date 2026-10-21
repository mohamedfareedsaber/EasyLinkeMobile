import type {
  AuthRepository,
  AuthSession,
  RequestOtpParams,
  RequestOtpResult,
  VerifyOtpParams,
} from '@/domain/repositories/AuthRepository';

import { mockBeneficiary } from './mockBeneficiary';

/**
 * Demo auth repository with simulated OTP flow and one-tap demo account.
 */
export class MockAuthRepository implements AuthRepository {
  async requestOtp(params: RequestOtpParams): Promise<RequestOtpResult> {
    await new Promise((res) => setTimeout(res, 500));
    return {
      message: 'إذا كانت البيانات مسجلة لدينا فسيصلك رمز التحقق على الرقم 010••••••00.',
      devOtp: '123456',
      maskedMobile: '010••••••00',
      resendAfterSeconds: 60,
      expiresInSeconds: 300,
    };
  }

  async verifyOtp(params: VerifyOtpParams): Promise<AuthSession> {
    await new Promise((res) => setTimeout(res, 500));
    if (params.otp !== '123456' && params.otp !== '1234' && params.otp.length < 4) {
      throw new Error('رمز التحقق غير صحيح');
    }
    return this.buildSession();
  }

  async logout(): Promise<void> {
    await new Promise((res) => setTimeout(res, 200));
  }

  async loginWithDemoAccount(): Promise<AuthSession> {
    return this.buildSession();
  }

  private buildSession(): AuthSession {
    return {
      accessToken: 'demo-session-token',
      beneficiary: mockBeneficiary,
    };
  }
}

