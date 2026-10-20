import { Redirect } from 'expo-router';

import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';

/**
 * Cold-start router:
 * - First launch this process → splash/intro
 * - Already signed in and intro done → app shell
 * - Signed out after intro → login
 */
export default function IndexRoute() {
  const sessionToken = useAuthSessionStore((state) => state.sessionToken);
  const hasSeenIntroThisLaunch = useAuthSessionStore(
    (state) => state.hasSeenIntroThisLaunch,
  );

  if (!hasSeenIntroThisLaunch) {
    return <Redirect href="/(auth)/splash" />;
  }

  if (sessionToken) {
    return <Redirect href="/(app)/home" />;
  }

  return <Redirect href="/(auth)/login" />;
}
