import type { BeneficiaryProfile } from '@/domain/repositories/BeneficiaryRepository';

export type RequestOtpParams = {
  /** الرقم القومي — 14 digits */
  nationalId: string;
  /** رقم الموبايل المسجل لدى المنشأة */
  mobile: string;
};

export type RequestOtpResult = {
  message: string;
  /** Available only in test environment */
  devOtp?: string;
};

export type VerifyOtpParams = {
  nationalId: string;
  otp: string;
  deviceName?: string;
};

/**
 * Result of a successful login attempt.
 */
export type AuthSession = {
  accessToken: string;
  refreshToken?: string;
  beneficiary: BeneficiaryProfile;
};

/**
 * Port for authentication.
 */
export interface AuthRepository {
  requestOtp(params: RequestOtpParams): Promise<RequestOtpResult>;
  verifyOtp(params: VerifyOtpParams): Promise<AuthSession>;
  logout(): Promise<void>;
  /** One-tap demo path */
  loginWithDemoAccount(): Promise<AuthSession>;
}

