import { SplashScreen } from '@/features/auth/screens/SplashScreen';

/** Route wrapper — keeps Expo Router file thin; UI lives in features/auth. */
export default function SplashRoute() {
  return <SplashScreen />;
}
