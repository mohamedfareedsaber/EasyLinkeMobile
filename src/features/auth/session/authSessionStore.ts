import { create } from 'zustand';

import type { BeneficiaryProfile } from '@/domain/repositories/BeneficiaryRepository';
import { tokenStorage } from '@/core/auth/tokenStorage';
import { setOnUnauthorizedCallback } from '@/core/api/apiClient';
import { env } from '@/core/config/env';
import { mockBeneficiary } from '@/data/mock/mockBeneficiary';

type AuthSessionState = {
  sessionToken: string | null;
  beneficiary: BeneficiaryProfile | null;
  isLoadingSession: boolean;
  hasSeenIntroThisLaunch: boolean;
  setSession: (input: {
    sessionToken: string;
    beneficiary: BeneficiaryProfile;
  }) => void;
  clearSession: () => void;
  markIntroSeen: () => void;
  initSession: () => Promise<void>;
};

export const useAuthSessionStore = create<AuthSessionState>((set, get) => ({
  sessionToken: env.isDemoMode ? 'demo-session-token' : null,
  beneficiary: env.isDemoMode ? mockBeneficiary : null,
  isLoadingSession: true,
  hasSeenIntroThisLaunch: true,
  setSession: ({ sessionToken, beneficiary }) =>
    set({ sessionToken, beneficiary, isLoadingSession: false }),
  clearSession: () => {
    void tokenStorage.clearTokens();
    set({ sessionToken: null, beneficiary: null, isLoadingSession: false });
  },
  markIntroSeen: () => set({ hasSeenIntroThisLaunch: true }),
  initSession: async () => {
    try {
      const storedToken = await tokenStorage.getStoredAccessToken();
      if (storedToken) {
        set({
          sessionToken: storedToken,
          beneficiary:
            storedToken === 'demo-session-token'
              ? mockBeneficiary
              : get().beneficiary,
          isLoadingSession: false,
        });
      } else {
        set({
          sessionToken: env.isDemoMode ? 'demo-session-token' : null,
          beneficiary: env.isDemoMode ? mockBeneficiary : null,
          isLoadingSession: false,
        });
      }
    } catch {
      set({ sessionToken: null, beneficiary: null, isLoadingSession: false });
    }
  },
}));

// Automatically clear session if an API call fails with 401 and refresh token is invalid
// Never clear session if user is in demo mode
setOnUnauthorizedCallback(() => {
  const currentToken = useAuthSessionStore.getState().sessionToken;
  if (currentToken && currentToken !== 'demo-session-token') {
    useAuthSessionStore.getState().clearSession();
  }
});
