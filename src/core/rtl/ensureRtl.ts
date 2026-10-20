import { I18nManager } from 'react-native';

/**
 * Forces RTL layout for Arabic-first EasyLink.
 * Must run before the root layout mounts (see project `index.ts`).
 * Returns whether a reload is needed after flipping direction (native quirk).
 */
export function ensureRtl(): { didChangeDirection: boolean } {
  const shouldForceRtl = true;
  let didChangeDirection = false;

  if (!I18nManager.isRTL && shouldForceRtl) {
    I18nManager.allowRTL(true);
    I18nManager.forceRTL(true);
    didChangeDirection = true;
  }

  return { didChangeDirection };
}
