import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Redirect } from 'expo-router';

import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';

/**
 * Cold-start router:
 * - Restores persisted session from secure storage
 * - Directs to splash / home / login based on state
 */
export default function IndexRoute() {
  const sessionToken = useAuthSessionStore((state) => state.sessionToken);
  const isLoadingSession = useAuthSessionStore(
    (state) => state.isLoadingSession
  );
  const hasSeenIntroThisLaunch = useAuthSessionStore(
    (state) => state.hasSeenIntroThisLaunch
  );
  const initSession = useAuthSessionStore((state) => state.initSession);

  useEffect(() => {
    void initSession();
  }, [initSession]);

  if (isLoadingSession) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#051E28',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator color="#189BA3" size="large" />
      </View>
    );
  }

  if (!hasSeenIntroThisLaunch) {
    return <Redirect href="/(auth)/splash" />;
  }

  if (sessionToken) {
    return <Redirect href="/(app)/home" />;
  }

  return <Redirect href="/(auth)/login" />;
}
