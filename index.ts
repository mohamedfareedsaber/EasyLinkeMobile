/**
 * Custom entry: apply RTL side-effects before Expo Router registers the app.
 * `expo-router/entry` must stay last per Expo Router docs.
 */
import { ensureRtl } from './src/core/rtl/ensureRtl';

ensureRtl();

import 'expo-router/entry';
