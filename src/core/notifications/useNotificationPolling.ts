import { useEffect, useRef } from 'react';
import { AppState, type AppStateStatus } from 'react-native';

import { useNotificationsStore } from './notificationsStore';
import { env } from '@/core/config/env';
import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';

/**
 * Polling hook:
 * - Polls unread-count every 60 seconds while app is in foreground and user is signed in.
 * - Pauses polling when app enters background to save battery and network.
 */
export function useNotificationPolling() {
  const sessionToken = useAuthSessionStore((state) => state.sessionToken);
  const fetchUnreadCount = useNotificationsStore((state) => state.fetchUnreadCount);
  const appState = useRef<AppStateStatus>((AppState.currentState ?? 'active') as AppStateStatus);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!sessionToken) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    // Initial check
    void fetchUnreadCount();

    const pollIntervalMs = (env.pollAfterSeconds || 60) * 1000;

    const startPolling = () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        if (appState.current === 'active') {
          void fetchUnreadCount();
        }
      }, pollIntervalMs);
    };

    const stopPolling = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    startPolling();

    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // App has come to the foreground!
        void fetchUnreadCount();
        startPolling();
      } else if (nextAppState.match(/inactive|background/)) {
        // App went to background
        stopPolling();
      }
      appState.current = nextAppState;
    });

    return () => {
      stopPolling();
      subscription.remove();
    };
  }, [sessionToken, fetchUnreadCount]);
}
