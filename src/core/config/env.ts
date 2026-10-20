/**
 * App runtime mode flags.
 * `isDemoMode` stays true until a real API base URL is wired.
 */
export const env = {
  appName: 'EasyLink',
  /** Product Arabic name shown on splash / branding */
  productNameAr: 'تأميني',
  /** Demo uses MockRepositories; flip when ApiRepositories are ready */
  isDemoMode: true as boolean,
} as const;
