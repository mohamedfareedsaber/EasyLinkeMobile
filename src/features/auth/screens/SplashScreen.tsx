import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { StatusBar } from 'expo-status-bar';

import { fonts } from '@/core/theme';
import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';
import { BrandLogo } from '@/shared/ui/BrandLogo';

const INTRO_DURATION_MS = 2400;

/**
 * Minimalist Luxury Splash (SwiftCare+ Pattern):
 * - Concentric ripple rings in the top-left background.
 * - Circular emblem medallion badge with ambient medical cyan glow.
 * - Bold Cairo typography with generous whitespace.
 * - Refined progress bar and digital healthcare subtitle.
 */
export function SplashScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const sessionToken = useAuthSessionStore((state) => state.sessionToken);
  const markIntroSeen = useAuthSessionStore((state) => state.markIntroSeen);

  const [fadeAnim] = useState(() => new Animated.Value(0));
  const [scaleAnim] = useState(() => new Animated.Value(0.92));
  const [progress] = useState(() => new Animated.Value(0));
  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 45,
        useNativeDriver: true,
      }),
      Animated.timing(progress, {
        toValue: 1,
        duration: INTRO_DURATION_MS,
        useNativeDriver: false,
      }),
    ]).start(({ finished }) => {
      if (!finished) {
        return;
      }

      markIntroSeen();
      if (sessionToken) {
        router.replace('/(app)/home');
      } else {
        router.replace('/(auth)/login');
      }
    });
  }, [markIntroSeen, progress, router, sessionToken, fadeAnim, scaleAnim]);

  return (
    <LinearGradient
      colors={['#031720', '#072A38', '#041B24']}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.8, y: 1 }}
      style={styles.root}
    >
      <StatusBar style="light" />

      {/* Decorative High-Tech Concentric Ripple Rings (Top-Left) */}
      <View style={styles.rippleOrigin} pointerEvents="none">
        <View style={[styles.ring, { width: 100, height: 100, borderRadius: 50, opacity: 0.3 }]} />
        <View style={[styles.ring, { width: 170, height: 170, borderRadius: 85, opacity: 0.24 }]} />
        <View style={[styles.ring, { width: 250, height: 250, borderRadius: 125, opacity: 0.18 }]} />
        <View style={[styles.ring, { width: 340, height: 340, borderRadius: 170, opacity: 0.12 }]} />
        <View style={[styles.ring, { width: 440, height: 440, borderRadius: 220, opacity: 0.08 }]} />
      </View>

      {/* Subtle Fluid Ambient Glow Wave */}
      <View style={styles.fluidWave} pointerEvents="none" />

      {/* Center Stage: Circular Emblem + Product Name + Tagline */}
      <Animated.View
        style={[
          styles.centerStage,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <BrandLogo variant="splash" size={110} />
        <Text style={styles.title}>{t('splash.productName')}</Text>
        <Text style={styles.subtitle}>{t('splash.tagline')}</Text>

        {/* Sleek Minimal Progress Line */}
        <View
          style={styles.progressTrack}
          onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
        >
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, barWidth || 1],
                }),
              },
            ]}
          />
        </View>
      </Animated.View>

      {/* Bottom Legal / Product Description */}
      <Text style={styles.bottomNote}>
        تجربة رقمية للتأمين الصحي الشامل
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#031720',
  },
  rippleOrigin: {
    position: 'absolute',
    top: -60,
    left: -60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderWidth: 1.2,
    borderColor: '#2CD0D9',
  },
  fluidWave: {
    position: 'absolute',
    bottom: -100,
    right: -120,
    width: 420,
    height: 420,
    borderRadius: 210,
    backgroundColor: 'rgba(38, 208, 206, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(38, 208, 206, 0.08)',
  },
  centerStage: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    width: '100%',
  },
  title: {
    marginTop: 28,
    color: '#FFFFFF',
    fontSize: 40,
    fontFamily: fonts.extraBold,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  subtitle: {
    marginTop: 6,
    color: '#A5E6EC',
    fontSize: 16,
    fontFamily: fonts.semiBold,
    textAlign: 'center',
  },
  progressTrack: {
    marginTop: 36,
    width: 170,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: '#26D0CE',
    shadowColor: '#26D0CE',
    shadowOpacity: 0.9,
    shadowRadius: 8,
    elevation: 4,
  },
  bottomNote: {
    position: 'absolute',
    bottom: 42,
    color: 'rgba(195, 233, 240, 0.6)',
    fontSize: 13,
    fontFamily: fonts.medium,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
});
