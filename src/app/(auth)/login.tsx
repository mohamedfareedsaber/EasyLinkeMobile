import { LoginScreen } from '@/features/auth/screens/LoginScreen';

/** Route wrapper — keeps Expo Router file thin; UI lives in features/auth. */
export default function LoginRoute() {
  return <LoginScreen />;
}
