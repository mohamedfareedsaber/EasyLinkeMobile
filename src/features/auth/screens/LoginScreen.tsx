import { useRef } from 'react';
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
  const otpInputRef = useRef<any>(null);
  const {
    step,
    nationalId,
    setNationalId,
    mobile,
    setMobile,
    otp,
    setOtp,
    devOtp,
    maskedMobile,
    infoMessage,
    errorMessage,
    isSubmitting,
    countdown,
    submitRequestOtp,
    submitVerifyOtp,
    resendOtp,
    backToInput,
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

        {/* Top Minimal Settings Bar: Language & Dark/Light Toggles + Back button in OTP mode */}
        <View style={styles.topBar}>
          {step === 'otp' ? (
            <Pressable
              style={styles.backPill}
              onPress={backToInput}
              accessibilityLabel="العودة"
            >
              <Ionicons
                name={isRtl ? 'chevron-forward' : 'chevron-back'}
                size={16}
                color="#D0EBF0"
              />
              <Text style={styles.backPillText}>العودة</Text>
            </Pressable>
          ) : (
            <View />
          )}

          <View style={styles.topBarActions}>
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
        </View>

        {/* Circular Emblem Badge */}
        <BrandLogo variant="login" size={step === 'otp' ? 56 : 82} />

        {/* Gateway Pill Badge */}
        <View style={styles.gatewayBadge}>
          <Text style={styles.gatewayBadgeText}>
            {step === 'otp' ? 'التحقق من الهوية • تأكيد الحساب' : t('login.gatewayBadge')}
          </Text>
        </View>

        {step === 'input' ? (
          <>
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
          </>
        ) : null}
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
            <Ionicons
              name={step === 'otp' ? 'key-outline' : 'shield-checkmark-outline'}
              size={24}
              color="#00838F"
            />
          </View>

          <Text style={[styles.welcome, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {step === 'otp' ? t('login.otpLabel') : t('login.welcome')}
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: isDark ? colors.textMuted : '#64748B' }]}>
            {step === 'otp'
              ? t('login.sentTo', { mobile: maskedMobile || mobile })
              : t('login.welcomeSubtitle')}
          </Text>

          {step === 'input' ? (
            <>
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

              {/* Mobile Number */}
              <Text style={[styles.label, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                {t('login.mobileLabel')}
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
                  <Ionicons name="call-outline" size={17} color="#00838F" />
                </View>
                <TextInput
                  value={mobile}
                  onChangeText={setMobile}
                  placeholder={t('login.mobilePlaceholder')}
                  placeholderTextColor={isDark ? colors.textMuted : '#94A3B8'}
                  keyboardType="phone-pad"
                  maxLength={11}
                  style={[
                    styles.input,
                    {
                      color: isDark ? '#FFFFFF' : '#082531',
                      textAlign: isRtl ? 'right' : 'left',
                    },
                  ]}
                />
              </View>

              {errorMessage ? (
                <View
                  style={[
                    styles.errorAlert,
                    {
                      backgroundColor: isDark
                        ? 'rgba(239, 68, 68, 0.12)'
                        : '#FEF2F2',
                      borderColor: isDark
                        ? 'rgba(239, 68, 68, 0.35)'
                        : '#FCA5A5',
                    },
                  ]}
                >
                  <Ionicons name="alert-circle" size={18} color="#EF4444" />
                  <Text
                    style={[
                      styles.errorAlertText,
                      { color: isDark ? '#FCA5A5' : '#B91C1C' },
                    ]}
                  >
                    {errorMessage}
                  </Text>
                </View>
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
                  void submitRequestOtp();
                }}
              >
                {isSubmitting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.primaryButtonText}>{t('login.requestOtp')}</Text>
                )}
              </Pressable>
            </>
          ) : (
            <>
              {/* Recipient summary pill with Edit button */}
              <View
                style={[
                  styles.summaryCard,
                  {
                    backgroundColor: isDark ? 'rgba(38, 208, 206, 0.08)' : '#F0FDFA',
                    borderColor: isDark ? 'rgba(38, 208, 206, 0.22)' : '#CCFBF1',
                  },
                ]}
              >
                <View style={styles.summaryInfo}>
                  <View style={styles.summaryPhoneRow}>
                    <Ionicons
                      name="phone-portrait-outline"
                      size={16}
                      color={isDark ? '#26D0CE' : '#00838F'}
                    />
                    <Text
                      style={[
                        styles.summaryPhone,
                        { color: isDark ? '#FFFFFF' : '#006064' },
                      ]}
                    >
                      {maskedMobile || mobile}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.summaryId,
                      { color: isDark ? colors.textMuted : '#64748B' },
                    ]}
                  >
                    {t('login.nationalIdLabel')}: {nationalId}
                  </Text>
                </View>

                <Pressable
                  onPress={backToInput}
                  style={[
                    styles.editButton,
                    {
                      backgroundColor: isDark
                        ? 'rgba(38, 208, 206, 0.14)'
                        : '#E0F7FA',
                    },
                  ]}
                  hitSlop={8}
                >
                  <Ionicons name="pencil-outline" size={13} color="#00838F" />
                  <Text style={styles.editButtonText}>{t('login.editPhone')}</Text>
                </Pressable>
              </View>

              {/* Server Info Message from Response */}
              {infoMessage ? (
                <View
                  style={[
                    styles.infoNotice,
                    {
                      backgroundColor: isDark
                        ? 'rgba(38, 208, 206, 0.08)'
                        : '#F0FDFA',
                      borderColor: isDark
                        ? 'rgba(38, 208, 206, 0.25)'
                        : '#99F6E4',
                    },
                  ]}
                >
                  <Ionicons
                    name="information-circle-outline"
                    size={16}
                    color={isDark ? '#26D0CE' : '#0D9488'}
                  />
                  <Text
                    style={[
                      styles.infoNoticeText,
                      { color: isDark ? '#D0EBF0' : '#115E59' },
                    ]}
                  >
                    {infoMessage}
                  </Text>
                </View>
              ) : null}

              {/* Dev OTP Quick-Fill Badge */}
              {devOtp ? (
                <Pressable
                  style={[
                    styles.devOtpBadge,
                    {
                      backgroundColor: isDark
                        ? 'rgba(245, 158, 11, 0.15)'
                        : '#FEF3C7',
                      borderColor: isDark
                        ? 'rgba(245, 158, 11, 0.4)'
                        : '#FDE68A',
                    },
                  ]}
                  onPress={() => setOtp(devOtp)}
                  accessibilityRole="button"
                  accessibilityLabel="تعبئة رمز التحقق"
                >
                  <Ionicons name="flash" size={14} color="#D97706" />
                  <Text style={styles.devOtpText}>
                    رمز التحقق التجريبي: {devOtp} (اضغط للتعبئة)
                  </Text>
                </Pressable>
              ) : null}

              {/* 6-Digit OTP Label */}
              <Text style={[styles.label, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                {t('login.otpLabel')} (6 أرقام)
              </Text>

              {/* 6-Digit OTP Boxes */}
              <Pressable
                style={styles.otpBoxesRow}
                onPress={() => otpInputRef.current?.focus()}
                accessibilityLabel="أدخل رمز التحقق المكون من 6 أرقام"
              >
                {[0, 1, 2, 3, 4, 5].map((index) => {
                  const digit = otp[index] || '';
                  const isCurrent =
                    otp.length === index || (otp.length === 6 && index === 5);
                  return (
                    <View
                      key={index}
                      style={[
                        styles.otpBox,
                        {
                          backgroundColor: isDark
                            ? 'rgba(2, 44, 59, 0.5)'
                            : '#F8FAFC',
                          borderColor: isCurrent
                            ? (isDark ? '#26D0CE' : '#00838F')
                            : digit
                            ? (isDark ? 'rgba(38, 208, 206, 0.5)' : '#00838F')
                            : (isDark ? colors.border : '#E2E8F0'),
                        },
                        isCurrent && styles.otpBoxFocused,
                      ]}
                    >
                      <Text
                        style={[
                          styles.otpDigit,
                          { color: isDark ? '#FFFFFF' : '#082531' },
                        ]}
                      >
                        {digit}
                      </Text>
                    </View>
                  );
                })}

                {/* Real hidden TextInput overlay */}
                <TextInput
                  ref={otpInputRef}
                  value={otp}
                  onChangeText={(val) => {
                    const clean = val.replace(/[^0-9]/g, '').slice(0, 6);
                    setOtp(clean);
                  }}
                  keyboardType="number-pad"
                  maxLength={6}
                  autoFocus
                  caretHidden
                  style={styles.hiddenOtpInput}
                  textContentType="oneTimeCode"
                />
              </Pressable>

              {/* Resend OTP button / timer */}
              <View style={styles.resendRow}>
                <Ionicons
                  name={countdown > 0 ? 'time-outline' : 'refresh-outline'}
                  size={15}
                  color={
                    countdown > 0
                      ? (isDark ? colors.textMuted : '#94A3B8')
                      : (isDark ? colors.accent : '#00838F')
                  }
                />
                <Pressable
                  disabled={countdown > 0 || isSubmitting}
                  onPress={() => void resendOtp()}
                >
                  <Text
                    style={[
                      styles.resendText,
                      {
                        color:
                          countdown > 0
                            ? (isDark ? colors.textMuted : '#94A3B8')
                            : (isDark ? colors.accent : '#00838F'),
                      },
                    ]}
                  >
                    {countdown > 0
                      ? t('login.resendIn', { count: countdown })
                      : t('login.resendOtp')}
                  </Text>
                </Pressable>
              </View>

              {/* Error Alert Banner */}
              {errorMessage ? (
                <View
                  style={[
                    styles.errorAlert,
                    {
                      backgroundColor: isDark
                        ? 'rgba(239, 68, 68, 0.12)'
                        : '#FEF2F2',
                      borderColor: isDark
                        ? 'rgba(239, 68, 68, 0.35)'
                        : '#FCA5A5',
                    },
                  ]}
                >
                  <Ionicons
                    name="alert-circle"
                    size={16}
                    color={isDark ? '#EF4444' : '#DC2626'}
                  />
                  <Text
                    style={[
                      styles.errorAlertText,
                      { color: isDark ? '#EF4444' : '#DC2626' },
                    ]}
                  >
                    {errorMessage}
                  </Text>
                </View>
              ) : null}

              {/* Verify Button */}
              <Pressable
                style={[
                  styles.primaryButton,
                  { backgroundColor: isDark ? colors.accent : '#072E3D' },
                  isSubmitting && styles.buttonDisabled,
                ]}
                disabled={isSubmitting}
                onPress={() => {
                  void submitVerifyOtp();
                }}
              >
                {isSubmitting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.primaryButtonText}>{t('login.verifyAndLogin')}</Text>
                )}
              </Pressable>
            </>
          )}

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
    alignItems: 'center',
    width: '100%',
    marginBottom: 4,
    zIndex: 10,
  },
  topBarActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.20)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radii.pill,
  },
  backPillText: {
    color: '#D0EBF0',
    fontSize: 12,
    fontFamily: fonts.semiBold,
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
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 4,
    marginBottom: 6,
  },
  summaryPhone: {
    fontSize: 15,
    fontFamily: fonts.bold,
  },
  summaryId: {
    fontSize: 12,
    fontFamily: fonts.medium,
    marginTop: 2,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#E0F7FA',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: radii.sm,
  },
  editButtonText: {
    fontSize: 12,
    fontFamily: fonts.semiBold,
    color: '#00838F',
  },
  infoNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: radii.sm,
    borderWidth: 1,
    marginBottom: 8,
  },
  infoNoticeText: {
    flex: 1,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 18,
    textAlign: 'left',
  },
  devOtpBadge: {
    backgroundColor: 'rgba(245, 158, 11, 0.12)',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    borderWidth: 1,
    borderRadius: radii.sm,
    paddingVertical: 6,
    paddingHorizontal: 10,
    alignSelf: 'center',
    marginBottom: 6,
  },
  devOtpText: {
    color: '#D97706',
    fontSize: 12,
    fontFamily: fonts.bold,
  },
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 8,
    marginBottom: 4,
  },
  resendText: {
    fontSize: 13,
    fontFamily: fonts.semiBold,
  },
  summaryInfo: {
    flex: 1,
    alignItems: 'flex-start',
    gap: 3,
  },
  summaryPhoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  otpBoxesRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginVertical: 10,
    position: 'relative',
  },
  otpBox: {
    width: 48,
    height: 54,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  otpBoxFocused: {
    borderWidth: 2,
    elevation: 3,
    shadowColor: '#00838F',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  otpDigit: {
    fontSize: 22,
    fontFamily: fonts.bold,
    textAlign: 'center',
  },
  hiddenOtpInput: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0,
  },
  errorAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 4,
  },
  errorAlertText: {
    fontSize: 12.5,
    fontFamily: fonts.semiBold,
    flex: 1,
    textAlign: 'right',
  },
});

