/**
 * App runtime mode and API configuration.
 */
export const env = {
  appName: 'EasyLink',
  /** Product Arabic name shown on splash / branding */
  productNameAr: 'تأميني',
  /** UHIA Patient Mobile App API Base URL */
  apiBaseUrl: 'https://196.218.246.250:2121/UHIA_BE',
  /** Polling interval for unread notifications in seconds (60s as specified in API docs) */
  pollAfterSeconds: 60,
  /** Flip to true if offline demo mode is forced */
  isDemoMode: false as boolean,
} as const;

