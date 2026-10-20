import { Stack } from 'expo-router';

import { colors } from '@/core/theme';

/**
 * Auth group stack: splash + login only in this slice.
 * No tab bar here — product chrome comes with the (app) group later.
 */
export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.primaryDark },
        animation: 'fade',
      }}
    />
  );
}
