import { create } from 'zustand';

import type { BeneficiaryProfile } from '@/domain/repositories/BeneficiaryRepository';
import { mockBeneficiary } from '@/data/mock/mockBeneficiary';

/**
 * Client-only session state after login.
 * Not server cache — TanStack Query will own lists later; this owns "am I signed in?".
 */
type AuthSessionState = {
  sessionToken: string | null;
  beneficiary: BeneficiaryProfile | null;
  /** True after splash finished its intro animation once this cold start */
  hasSeenIntroThisLaunch: boolean;
  setSession: (input: {
    sessionToken: string;
    beneficiary: BeneficiaryProfile;
  }) => void;
  clearSession: () => void;
  markIntroSeen: () => void;
};

export const useAuthSessionStore = create<AuthSessionState>((set) => ({
  sessionToken: __DEV__ ? 'demo-session-token' : null,
  beneficiary: __DEV__ ? mockBeneficiary : null,
  hasSeenIntroThisLaunch: true,
  setSession: ({ sessionToken, beneficiary }) =>
    set({ sessionToken, beneficiary }),
  clearSession: () => set({ sessionToken: null, beneficiary: null }),
  markIntroSeen: () => set({ hasSeenIntroThisLaunch: true }),
}));
