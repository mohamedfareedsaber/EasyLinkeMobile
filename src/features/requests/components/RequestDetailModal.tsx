import { useState } from 'react';
import {
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, radii, spacing, useThemeStore } from '@/core/theme';
import type { MedicalRequest } from '../entities/MedicalRequest';

type RequestDetailModalProps = {
  visible: boolean;
  onClose: () => void;
  request: MedicalRequest | null;
};


export function RequestDetailModal({
  visible,
  onClose,
  request,
}: RequestDetailModalProps) {
  const { colors, isDark } = useThemeStore();
  const [copied, setCopied] = useState(false);

  if (!request) return null;

  const handleCopyCode = () => {
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleCallProvider = () => {
    if (request.providerPhone) {
      Linking.openURL(`tel:${request.providerPhone}`).catch(() => { });
    }
  };

  const handleOpenMaps = () => {
    const query = encodeURIComponent(`${request.providerName} ${request.providerAddress}`);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`).catch(() => { });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={styles.backdropTouch} onPress={onClose} />

        <View
          style={[
            styles.sheetContainer,
            {
              backgroundColor: isDark ? '#061E28' : '#FFFFFF',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.3)' : 'rgba(0, 131, 143, 0.15)',
            },
          ]}
        >
          {/* Top Handle */}
          <View style={styles.sheetHandleWrap}>
            <View
              style={[
                styles.sheetHandle,
                { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.15)' : '#CBD5E1' },
              ]}
            />
          </View>

          {/* Close button top-left */}
          <Pressable
            style={[
              styles.closeBtn,
              { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.08)' : '#F1F5F9' },
            ]}
            onPress={onClose}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="إغلاق النافذة"
          >
            <Ionicons
              name="close"
              size={18}
              color={isDark ? '#94A3B8' : '#475569'}
            />
          </Pressable>

          {/* Centered Modal Header (كما طلب المستخدم: في النص وبدون كركبة) */}
          <View style={styles.headerBarCentered}>
            <Text
              style={[styles.headerTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}
            >
              تفاصيل تصريح الإحالة الطبية
            </Text>
            <Text
              style={[styles.headerSub, { color: isDark ? '#26D0CE' : '#00838F' }]}
            >
              منظومة التأمين الصحي الشامل الموحدة
            </Text>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollBody}
          >
            {/* 1. Digital Medical Referral Pass (تصريح الإحالة الرقمي) */}
            <View
              style={[
                styles.digitalPassCard,
                {
                  backgroundColor: isDark ? '#0A2A38' : '#F0FDFA',
                  borderColor: isDark ? 'rgba(38, 208, 206, 0.35)' : '#99F6E4',
                },
              ]}
            >
              <View style={styles.passTopRow}>
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor: isDark
                        ? `${request.statusColor}22`
                        : request.statusBg,
                      borderColor: `${request.statusColor}44`,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.pulseDot,
                      { backgroundColor: request.statusColor },
                    ]}
                  />
                  <Text style={[styles.statusBadgeText, { color: request.statusColor }]}>
                    {request.statusLabel}
                  </Text>
                </View>

                <Text style={[styles.passType, { color: isDark ? '#26D0CE' : '#00838F' }]}>
                  إحالة إلكترونية معتمدة
                </Text>
              </View>

              <Text
                style={[styles.passTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}
              >
                {request.title}
              </Text>
              <Text style={[styles.passCategory, { color: isDark ? colors.textMuted : '#64748B' }]}>
                {request.category} • الأولوية: {request.urgency}
              </Text>

              {/* Barcode & Reference Code Area */}
              <View
                style={[
                  styles.barcodeBox,
                  {
                    backgroundColor: isDark ? '#041720' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : '#CCFBF1',
                  },
                ]}
              >
                <View style={styles.barcodeVisual}>
                  {[4, 2, 6, 3, 5, 2, 7, 4, 2, 5, 3, 6, 2, 4, 7, 3, 2, 5, 4, 6].map(
                    (w, idx) => (
                      <View
                        key={idx}
                        style={[
                          styles.barcodeLine,
                          {
                            width: w,
                            backgroundColor: isDark ? '#26D0CE' : '#00838F',
                          },
                        ]}
                      />
                    )
                  )}
                </View>

                <View style={styles.codeRow}>
                  <Text
                    style={[styles.codeText, { color: isDark ? '#FFFFFF' : '#082531' }]}
                  >
                    {request.id}
                  </Text>

                  <Pressable
                    style={[
                      styles.copyBtn,
                      {
                        backgroundColor: copied
                          ? isDark
                            ? 'rgba(16, 185, 129, 0.2)'
                            : '#DCFCE7'
                          : isDark
                            ? 'rgba(38, 208, 206, 0.15)'
                            : '#E0F7FA',
                      },
                    ]}
                    onPress={handleCopyCode}
                  >
                    <Ionicons
                      name={copied ? 'checkmark-circle' : 'copy-outline'}
                      size={13}
                      color={copied ? '#10B981' : isDark ? '#26D0CE' : '#00838F'}
                    />
                    <Text
                      style={[
                        styles.copyBtnText,
                        {
                          color: copied ? '#10B981' : isDark ? '#26D0CE' : '#00838F',
                        },
                      ]}
                    >
                      {copied ? 'تم النسخ' : 'نسخ الرقم'}
                    </Text>
                  </Pressable>
                </View>

                <Text style={styles.barcodeHint}>
                  أبرز هذا الرمز عند شباك الاستقبال لدى مقدم الخدمة
                </Text>
              </View>

              {/* Simplified Provider & Validity details */}
              <View style={styles.passFooterGrid}>
                <View style={styles.passFooterCol}>
                  <Text style={styles.passFooterLabel}>مقدم الخدمة المعتمد</Text>
                  <Text
                    style={[styles.passFooterVal, { color: isDark ? '#FFFFFF' : '#082531' }]}
                    numberOfLines={1}
                  >
                    {request.providerName}
                  </Text>
                </View>

                <View style={styles.passFooterCol}>
                  <Text style={styles.passFooterLabel}>صلاحية الإحالة</Text>
                  <Text
                    style={[styles.passFooterVal, { color: isDark ? '#10B981' : '#059669' }]}
                    numberOfLines={1}
                  >
                    {request.expiryDate}
                  </Text>
                </View>
              </View>
            </View>

            {/* 2. Step-by-Step Clinical Journey (مسار الرعاية المنظم) */}
            <View style={styles.sectionWrap}>
              <View style={styles.sectionHeader}>
                <Ionicons
                  name="git-commit-outline"
                  size={16}
                  color={isDark ? '#26D0CE' : '#00838F'}
                />
                <Text
                  style={[styles.sectionTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}
                >
                  مسار الرعاية الطبية
                </Text>
              </View>

              <View
                style={[
                  styles.journeyBox,
                  {
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : '#F8FAFC',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.06)' : '#E2E8F0',
                  },
                ]}
              >
                {request.journey.map((step, idx) => {
                  const isLast = idx === request.journey.length - 1;

                  return (
                    <View key={step.stepNumber} style={styles.stepItemRow}>
                      <View style={styles.timelineCol}>
                        <View
                          style={[
                            styles.stepNode,
                            {
                              backgroundColor: step.completed
                                ? isDark
                                  ? '#26D0CE'
                                  : '#00838F'
                                : step.isCurrent
                                  ? isDark
                                    ? 'rgba(38, 208, 206, 0.2)'
                                    : '#E0F7FA'
                                  : isDark
                                    ? 'rgba(255, 255, 255, 0.08)'
                                    : '#CBD5E1',
                              borderColor: isDark ? '#26D0CE' : '#00838F',
                              borderWidth: step.isCurrent ? 2 : 0,
                            },
                          ]}
                        >
                          <Ionicons
                            name={
                              step.completed
                                ? 'checkmark'
                                : step.isCurrent
                                  ? 'hourglass-outline'
                                  : 'ellipse'
                            }
                            size={11}
                            color={
                              step.completed
                                ? '#FFFFFF'
                                : isDark
                                  ? '#26D0CE'
                                  : '#00838F'
                            }
                          />
                        </View>
                        {!isLast && (
                          <View
                            style={[
                              styles.timelineLine,
                              {
                                backgroundColor: step.completed
                                  ? isDark
                                    ? '#26D0CE'
                                    : '#00838F'
                                  : isDark
                                    ? 'rgba(255, 255, 255, 0.1)'
                                    : '#E2E8F0',
                              },
                            ]}
                          />
                        )}
                      </View>

                      <View style={styles.stepContentCol}>
                        <View style={styles.stepTitleRow}>
                          <Text
                            style={[
                              styles.stepTitle,
                              {
                                color: step.completed || step.isCurrent
                                  ? isDark
                                    ? '#FFFFFF'
                                    : '#082531'
                                  : isDark
                                    ? '#64748B'
                                    : '#94A3B8',
                              },
                            ]}
                          >
                            {step.title}
                          </Text>
                          {step.isCurrent && (
                            <View
                              style={[
                                styles.currentStepBadge,
                                {
                                  backgroundColor: isDark
                                    ? 'rgba(38, 208, 206, 0.2)'
                                    : '#E0F7FA',
                                },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.currentStepBadgeText,
                                  { color: isDark ? '#26D0CE' : '#00838F' },
                                ]}
                              >
                                المرحلة الحالية
                              </Text>
                            </View>
                          )}
                        </View>
                        <Text
                          style={[
                            styles.stepSubtitle,
                            { color: isDark ? colors.textMuted : '#64748B' },
                          ]}
                        >
                          {step.subtitle}
                        </Text>
                        {step.date ? (
                          <Text
                            style={[
                              styles.stepDate,
                              { color: isDark ? '#26D0CE' : '#00838F' },
                            ]}
                          >
                            {step.date}
                          </Text>
                        ) : null}
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>

            {/* 3. Provider Contact Actions (الاتصال والموقع) */}
            <View style={styles.providerActionsRow}>
              {request.providerPhone && (
                <Pressable
                  style={[
                    styles.providerActionBtn,
                    {
                      backgroundColor: isDark
                        ? 'rgba(38, 208, 206, 0.15)'
                        : '#E0F7FA',
                      borderColor: isDark
                        ? 'rgba(38, 208, 206, 0.3)'
                        : '#B2EBF2',
                    },
                  ]}
                  onPress={handleCallProvider}
                >
                  <Ionicons
                    name="call-outline"
                    size={15}
                    color={isDark ? '#26D0CE' : '#00838F'}
                  />
                  <Text
                    style={[
                      styles.providerActionBtnText,
                      { color: isDark ? '#26D0CE' : '#00838F' },
                    ]}
                  >
                    اتصال بالمركز
                  </Text>
                </Pressable>
              )}

              <Pressable
                style={[
                  styles.providerActionBtn,
                  {
                    backgroundColor: isDark
                      ? 'rgba(255, 255, 255, 0.05)'
                      : '#F1F5F9',
                    borderColor: isDark
                      ? 'rgba(255, 255, 255, 0.1)'
                      : '#E2E8F0',
                  },
                ]}
                onPress={handleOpenMaps}
              >
                <Ionicons
                  name="map-outline"
                  size={15}
                  color={isDark ? '#CBD5E1' : '#475569'}
                />
                <Text
                  style={[
                    styles.providerActionBtnText,
                    { color: isDark ? '#CBD5E1' : '#475569' },
                  ]}
                >
                  الموقع بالخرائط
                </Text>
              </Pressable>
            </View>

            {/* 4. Simple Patient Preparation Instructions */}
            {request.preparationNotes.length > 0 && (
              <View
                style={[
                  styles.instructionsBox,
                  {
                    backgroundColor: isDark
                      ? 'rgba(245, 158, 11, 0.08)'
                      : '#FFFBEB',
                    borderColor: isDark
                      ? 'rgba(245, 158, 11, 0.25)'
                      : '#FDE68A',
                  },
                ]}
              >
                <View style={styles.instructionsHeader}>
                  <Ionicons
                    name="information-circle-outline"
                    size={16}
                    color={isDark ? '#F59E0B' : '#D97706'}
                  />
                  <Text
                    style={[styles.instructionsTitle, { color: isDark ? '#FCD34D' : '#B45309' }]}
                  >
                    إرشادات هامة للمنتفع
                  </Text>
                </View>

                {request.preparationNotes.map((note, idx) => (
                  <View key={idx} style={styles.instructionItem}>
                    <View
                      style={[
                        styles.instructionBullet,
                        { backgroundColor: isDark ? '#F59E0B' : '#D97706' },
                      ]}
                    />
                    <Text
                      style={[
                        styles.instructionText,
                        { color: isDark ? '#FEF3C7' : '#92400E' },
                      ]}
                    >
                      {note}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Bottom Close Button */}
            <Pressable
              style={[
                styles.doneBtn,
                {
                  backgroundColor: isDark ? '#26D0CE' : '#00838F',
                },
              ]}
              onPress={onClose}
            >
              <Text style={styles.doneBtnText}>إغلاق التفاصيل</Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  backdropTouch: {
    flex: 1,
  },
  sheetContainer: {
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderWidth: 1,
    borderBottomWidth: 0,
    maxHeight: '88%',
    paddingBottom: 22,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 20,
  },
  sheetHandleWrap: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  closeBtn: {
    position: 'absolute',
    left: 16,
    top: 12,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  headerBarCentered: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: 4,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    gap: 2,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: fonts.bold,
    textAlign: 'center',
  },
  headerSub: {
    fontSize: 11,
    fontFamily: fonts.medium,
    textAlign: 'center',
  },
  scrollBody: {
    paddingHorizontal: spacing.md,
    paddingTop: 12,
    gap: 12,
    paddingBottom: 16,
  },
  digitalPassCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 13,
    gap: 9,
  },
  passTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  pulseDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  statusBadgeText: {
    fontSize: 10,
    fontFamily: fonts.bold,
  },
  passType: {
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  passTitle: {
    fontSize: 16,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  passCategory: {
    fontSize: 11.5,
    fontFamily: fonts.regular,
    textAlign: 'right',
  },
  barcodeBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 10,
    alignItems: 'center',
    gap: 6,
  },
  barcodeVisual: {
    flexDirection: 'row',
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    width: '100%',
  },
  barcodeLine: {
    height: '100%',
    borderRadius: 1,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingTop: 3,
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.pill,
  },
  copyBtnText: {
    fontSize: 10.5,
    fontFamily: fonts.bold,
  },
  codeText: {
    fontSize: 13.5,
    fontFamily: fonts.bold,
    letterSpacing: 0.5,
  },
  barcodeHint: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: '#64748B',
    textAlign: 'center',
  },
  passFooterGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
  },
  passFooterCol: {
    gap: 1,
    alignItems: 'flex-start',
    flex: 1,
  },
  passFooterLabel: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: '#64748B',
  },
  passFooterVal: {
    fontSize: 11.5,
    fontFamily: fonts.bold,
  },
  sectionWrap: {
    gap: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontSize: 13,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  journeyBox: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    gap: 10,
  },
  stepItemRow: {
    flexDirection: 'row',
    gap: 10,
  },
  timelineCol: {
    alignItems: 'center',
    width: 18,
  },
  stepNode: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginVertical: 2,
  },
  stepContentCol: {
    flex: 1,
    gap: 2,
    alignItems: 'flex-start',
    paddingBottom: 6,
  },
  stepTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepTitle: {
    fontSize: 12.5,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  currentStepBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: radii.pill,
  },
  currentStepBadgeText: {
    fontSize: 9.5,
    fontFamily: fonts.bold,
  },
  stepSubtitle: {
    fontSize: 11,
    fontFamily: fonts.regular,
    textAlign: 'right',
  },
  stepDate: {
    fontSize: 10.5,
    fontFamily: fonts.medium,
    textAlign: 'right',
  },
  providerActionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  providerActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  providerActionBtnText: {
    fontSize: 11.5,
    fontFamily: fonts.bold,
  },
  instructionsBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 10,
    gap: 6,
  },
  instructionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  instructionsTitle: {
    fontSize: 11.5,
    fontFamily: fonts.bold,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  instructionBullet: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginTop: 6,
  },
  instructionText: {
    flex: 1,
    fontSize: 11,
    fontFamily: fonts.medium,
    textAlign: 'right',
    lineHeight: 16,
  },
  doneBtn: {
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  doneBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontFamily: fonts.bold,
  },
});
