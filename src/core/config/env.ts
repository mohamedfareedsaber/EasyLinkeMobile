import Constants from 'expo-constants';
import { Platform } from 'react-native';

function getApiBaseUrl(): string {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }

  // In development, route through Metro dev server proxy to bypass Android's
  // SSLHandshakeException on untrusted/self-signed certificates (IP: 196.218.246.250:2121)
  if (__DEV__) {
    const hostUri = Constants.expoConfig?.hostUri;
    const host = hostUri ? hostUri.split(':')[0] : (Platform.OS === 'android' ? '10.0.2.2' : 'localhost');
    return `http://${host}:8081/UHIA_BE`;
  }

  return 'https://196.218.246.250:2121/UHIA_BE';
}

/**
 * App runtime mode and API configuration.
 */
export const env = {
  appName: 'EasyLink',
  /** Product Arabic name shown on splash / branding */
  productNameAr: 'تأميني',
  /** UHIA Patient Mobile App API Base URL */
  get apiBaseUrl(): string {
    return getApiBaseUrl();
  },
  /** Polling interval for unread notifications in seconds (60s as specified in API docs) */
  pollAfterSeconds: 60,
  /** Flip to true if offline demo mode is forced */
  isDemoMode: false as boolean,
} as const;

