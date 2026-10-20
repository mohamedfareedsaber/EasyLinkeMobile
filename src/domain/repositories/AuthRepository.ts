import type { BeneficiaryProfile } from '@/domain/repositories/BeneficiaryRepository';

/**
 * Credentials the login form collects — names match product fields, not API jargon.
 */
export type LoginCredentials = {
  /** رقم الانتفاع */
  benefitNumber: string;
  /** الرقم القومي — 14 digits when valid */
  nationalId: string;
};

/**
 * Result of a successful login attempt.
 * `sessionToken` is opaque; demo uses a fake string until real auth exists.
 */
export type AuthSession = {
  sessionToken: string;
  beneficiary: BeneficiaryProfile;
};

/**
 * Port for authentication.
 * UI calls this via a use-case/hook — never talks to mock/API directly.
 */
export interface AuthRepository {
  loginWithCredentials(credentials: LoginCredentials): Promise<AuthSession>;
  /** One-tap demo path from the login screen secondary button */
  loginWithDemoAccount(): Promise<AuthSession>;
}
