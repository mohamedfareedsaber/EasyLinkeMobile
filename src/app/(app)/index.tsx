import { Redirect } from 'expo-router';

/** Default signed-in landing → Home tab. */
export default function AppIndexRoute() {
  return <Redirect href="/(app)/home" />;
}
