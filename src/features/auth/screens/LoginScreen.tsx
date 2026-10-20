import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fonts, radii, spacing, typography, useThemeStore } from '@/core/theme';
import { useLogin } from '@/features/auth/hooks/useLogin';
import { BrandLogo } from '@/shared/ui/BrandLogo';

/**
 * Login UI with Senior Mobile Standards:
 * - High-tech concentric ripple rings in the background.
 * - Circular emblem medallion badge with cyan ambient glow.
 * - Cairo typography with strict typographic scale.
 * - Dynamic Dark and Light mode support via `useThemeStore`.
 * - Bilingual support (Arabic & English) with compact toggle icons.
 * - Feature cards matching 1:1 reference hierarchy.
 * - Badged input fields and solid petroleum primary CTA.
 */
export function LoginScreen() {
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors, isDark, toggleTheme } = useThemeStore();
  const {
    benefitNumber,
    setBenefitNumber,
    nationalId,
    setNationalId,
    fieldErrorKey,
    isSubmitting,
    submitCredentials,
    submitDemoAccount,
  } = useLogin();

  const isRtl = i18n.language === 'ar';

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar style="light" />

      {/* Hero Header with Deep Ocean Teal Gradient & Concentric Ripple Rings */}
      <LinearGradient
        colors={isDark ? ['#021017', '#051E28', '#072A38'] : ['#031720', '#072A38', '#0A3747']}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={[styles.hero, { paddingTop: insets.top + 6 }]}
      >
        {/* Decorative High-Tech Concentric Ripple Rings */}
        <View style={styles.rippleOrigin} pointerEvents="none">
          <View style={[styles.ring, { width: 90, height: 90, borderRadius: 45, opacity: 0.22 }]} />
          <View style={[styles.ring, { width: 160, height: 160, borderRadius: 80, opacity: 0.16 }]} />
          <View style={[styles.ring, { width: 240, height: 240, borderRadius: 120, opacity: 0.10 }]} />
          <View style={[styles.ring, { width: 330, height: 330, borderRadius: 165, opacity: 0.06 }]} />
        </View>

        {/* Top Minimal Settings Bar: Language & Dark/Light Toggles */}
        <View style={styles.topBar}>
          <Pressable
            style={styles.iconPill}
            onPress={() => {
              const nextLng = i18n.language === 'ar' ? 'en' : 'ar';
              void i18n.changeLanguage(nextLng);
            }}
            accessibilityLabel="Language"
          >
            <Ionicons name="globe-outline" size={14} color="#D0EBF0" />
            <Text style={styles.iconPillText}>{i18n.language === 'ar' ? 'EN' : 'عربي'}</Text>
          </Pressable>

          <Pressable
            style={styles.iconPill}
            onPress={toggleTheme}
            accessibilityLabel="Theme"
          >
            <Ionicons
              name={isDark ? 'sunny-outline' : 'moon-outline'}
              size={14}
              color="#D0EBF0"
            />
          </Pressable>
        </View>

        {/* Circular Emblem Badge */}
        <BrandLogo variant="login" size={82} />

        {/* Gateway Pill Badge */}
        <View style={styles.gatewayBadge}>
          <Text style={styles.gatewayBadgeText}>{t('login.gatewayBadge')}</Text>
        </View>

        {/* Hero Title & Body */}
        <Text style={styles.heroTitle}>
          {isRtl ? 'كل رعايتك الصحية\nفى مكان واحد' : t('login.heroTitle')}
        </Text>
        <Text style={styles.heroBody}>{t('login.heroBody')}</Text>

        {/* Three Healthcare Feature Cards (Native RTL: 1st=Right, 3rd=Left) */}
        <View style={styles.featuresRow}>
          <FeatureChip icon="medical-outline" label={t('login.featureServices')} />
          <FeatureChip icon="people-outline" label={t('login.featureFamily')} />
          <FeatureChip icon="document-text-outline" label={t('login.featureRequests')} />
        </View>
      </LinearGradient>

      {/* Sheet Content Card */}
      <KeyboardAvoidingView
        style={styles.sheetWrap}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.sheet,
            { backgroundColor: isDark ? colors.surface : '#FFFFFF' },
          ]}
          keyboardShouldPersistTaps="handled"
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Circular Shield Badge */}
          <View
            style={[
              styles.shieldDot,
              { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.16)' : '#E0F7FA' },
            ]}
          >
            <Ionicons name="shield-checkmark-outline" size={24} color="#00838F" />
          </View>

          <Text style={[styles.welcome, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {t('login.welcome')}
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: isDark ? colors.textMuted : '#64748B' }]}>
            {t('login.welcomeSubtitle')}
          </Text>

          {/* Benefit Number */}
          <Text style={[styles.label, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {t('login.benefitNumberLabel')}
          </Text>
          <View
            style={[
              styles.inputRow,
              {
                backgroundColor: isDark ? colors.surfaceSubtle : '#F8FAFC',
                borderColor: isDark ? colors.border : '#E2E8F0',
              },
            ]}
          >
            <View
              style={[
                styles.inputBadge,
                { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.15)' : '#E0F7FA' },
              ]}
            >
              <Ionicons name="shield-checkmark-outline" size={17} color="#00838F" />
            </View>
            <TextInput
              value={benefitNumber}
              onChangeText={setBenefitNumber}
              placeholder={t('login.benefitNumberPlaceholder')}
              placeholderTextColor={isDark ? colors.textMuted : '#94A3B8'}
              autoCapitalize="characters"
              style={[
                styles.input,
                {
                  color: isDark ? '#FFFFFF' : '#082531',
                  textAlign: isRtl ? 'right' : 'left',
                },
              ]}
            />
          </View>

          {/* National ID */}
          <Text style={[styles.label, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {t('login.nationalIdLabel')}
          </Text>
          <View
            style={[
              styles.inputRow,
              {
                backgroundColor: isDark ? colors.surfaceSubtle : '#F8FAFC',
                borderColor: isDark ? colors.border : '#E2E8F0',
              },
            ]}
          >
            <View
              style={[
                styles.inputBadge,
                { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.15)' : '#E0F7FA' },
              ]}
            >
              <Ionicons name="id-card-outline" size={17} color="#00838F" />
            </View>
            <TextInput
              value={nationalId}
              onChangeText={setNationalId}
              placeholder={t('login.nationalIdPlaceholder')}
              placeholderTextColor={isDark ? colors.textMuted : '#94A3B8'}
              keyboardType="number-pad"
              maxLength={14}
              style={[
                styles.input,
                {
                  color: isDark ? '#FFFFFF' : '#082531',
                  textAlign: isRtl ? 'right' : 'left',
                },
              ]}
            />
          </View>

          {fieldErrorKey ? (
            <Text style={styles.error}>{t(`login.${fieldErrorKey}`)}</Text>
          ) : null}

          {/* Submit Button */}
          <Pressable
            style={[
              styles.primaryButton,
              { backgroundColor: isDark ? colors.accent : '#072E3D' },
              isSubmitting && styles.buttonDisabled,
            ]}
            disabled={isSubmitting}
            onPress={() => {
              void submitCredentials();
            }}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryButtonText}>{t('login.submit')}</Text>
            )}
          </Pressable>

          {/* Demo Account Button */}
          <Pressable
            style={[
              styles.secondaryButton,
              {
                borderColor: isDark ? colors.accent : '#00838F',
                backgroundColor: isDark ? 'transparent' : '#FFFFFF',
              },
              isSubmitting && styles.buttonDisabled,
            ]}
            disabled={isSubmitting}
            onPress={() => {
              void submitDemoAccount();
            }}
          >
            <Text
              style={[
                styles.secondaryButtonText,
                { color: isDark ? colors.accent : '#00838F' },
              ]}
            >
              {t('login.demoAccount')}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function FeatureChip({
  icon,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
}) {
  return (
    <View style={styles.featureChip}>
      <Ionicons name={icon} size={23} color="#FFFFFF" />
      <Text style={styles.featureChipText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  hero: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    alignItems: 'center',
    gap: 7,
    overflow: 'hidden',
  },
  rippleOrigin: {
    position: 'absolute',
    top: -40,
    left: -40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderWidth: 1.2,
    borderColor: '#2CD0D9',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 4,
    zIndex: 10,
  },
  iconPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  iconPillText: {
    color: '#D0EBF0',
    fontSize: 11,
    fontFamily: fonts.semiBold,
  },
  gatewayBadge: {
    alignSelf: 'center',
    marginTop: 2,
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  gatewayBadgeText: {
    color: '#D0EBF0',
    fontSize: 11,
    fontFamily: fonts.semiBold,
    textAlign: 'center',
  },
  heroTitle: {
    marginTop: 4,
    color: '#FFFFFF',
    fontSize: 24,
    fontFamily: fonts.extraBold,
    textAlign: 'center',
    lineHeight: 33,
    letterSpacing: 0.3,
  },
  heroBody: {
    color: 'rgba(205, 235, 242, 0.85)',
    fontSize: 12.5,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 19,
    paddingHorizontal: spacing.xs,
  },
  featuresRow: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 8,
  },
  featureChip: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 4,
    minHeight: 76,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  featureChipText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontFamily: fonts.bold,
    textAlign: 'center',
  },
  sheetWrap: {
    flex: 1,
    marginTop: -16,
  },
  sheet: {
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: spacing.lg,
    paddingTop: 18,
    paddingBottom: spacing.xl,
    gap: 8,
    flexGrow: 1,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: -4 },
    elevation: 4,
  },
  shieldDot: {
    alignSelf: 'center',
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  welcome: {
    fontSize: 26,
    fontFamily: fonts.extraBold,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: typography.subtitle,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontFamily: fonts.bold,
    marginTop: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 16,
    paddingHorizontal: spacing.sm,
    minHeight: 54,
    gap: 8,
  },
  inputBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontSize: 14.5,
    fontFamily: fonts.semiBold,
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  error: {
    color: '#B91C1C',
    fontSize: typography.caption,
    fontFamily: fonts.semiBold,
    marginTop: 2,
  },
  primaryButton: {
    marginTop: 12,
    borderRadius: 16,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#072E3D',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: fonts.bold,
  },
  secondaryButton: {
    marginTop: 6,
    borderWidth: 1.5,
    borderRadius: 16,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    fontSize: 15,
    fontFamily: fonts.bold,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
});

