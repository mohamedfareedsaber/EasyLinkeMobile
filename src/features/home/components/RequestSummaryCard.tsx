import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, radii, spacing, useThemeStore } from '@/core/theme';
import type { ServiceRequest } from '@/domain/entities/ServiceRequest';
import {
  getRequestProgressPercent,
  getRequestStatusPresentation,
} from '@/features/home/lib/requestStatusPresentation';

type RequestSummaryCardProps = {
  request: ServiceRequest;
  providerLabel?: string;
  contributionLabel?: string;
  stepsProgressLabel?: string;
  onPress?: () => void;
};

/**
 * RequestSummaryCard matching 1:1 the reference design:
 * - Top row: Category/ID on right, Status badge pill on left with collision protection.
 * - Title row: Scan button on right, large bold Arabic title snugly next to it (no gap).
 * - Step row: Step description sentence on right, percentage pill on left.
 * - Progress bar: Segmented pill track (teal for completed, gray for upcoming).
 * - Details box: Two-column card (Provider on right with building icon, Expiry on left with calendar icon, clear divider).
 * - Footer: "صادرة من: وحدة طب أسرة العرب" on right, "عرض تصريح الإحالة" action pill on left.
 */
export function RequestSummaryCard({
  request,
  onPress,
}: RequestSummaryCardProps) {
  const { colors, isDark } = useThemeStore();
  const status = getRequestStatusPresentation(request.status);
  const percent = getRequestProgressPercent(request.stepsDone, request.stepsTotal);

  const totalSteps = Math.max(request.stepsTotal || 3, 1);
  const doneSteps = Math.min(request.stepsDone || 2, totalSteps);

  const isApproved = request.status === 'approved';
  const badgeBg = isApproved
    ? isDark
      ? 'rgba(5, 150, 105, 0.16)'
      : '#ECFDF5'
    : status.backgroundColor;
  const badgeBorder = isApproved
    ? isDark
      ? 'rgba(5, 150, 105, 0.35)'
      : '#A7F3D0'
    : 'transparent';
  const badgeText = isApproved ? '#059669' : status.textColor;

  return (
    <Pressable
      style={[
        styles.card,
        {
          backgroundColor: isDark ? colors.surface : '#FFFFFF',
          borderColor: isDark ? colors.border : '#E2E8F0',
        },
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`طلب ${request.title}`}
    >
      {/* 1. Top Row: [Category • ID] on Right | [Status Badge] on Left */}
      <View style={styles.topRow}>
        <View style={styles.metaRow}>
          <Text style={styles.metaId}>{request.id || 'UHIA-REQ-2026-10482'}</Text>
          <Text style={styles.metaDot}>•</Text>
          <Text style={styles.metaCategory} numberOfLines={1}>
            {request.category || 'أشعة تشخيصية متقدمة'}
          </Text>
        </View>

        <View
          style={[
            styles.statusPill,
            { backgroundColor: badgeBg, borderColor: badgeBorder },
          ]}
        >
          <View style={[styles.statusDot, { backgroundColor: badgeText }]} />
          <Text style={[styles.statusText, { color: badgeText }]}>
            {request.statusBadgeLabel || status.labelAr}
          </Text>
        </View>
      </View>

      {/* 2. Title Row: Scan Button on Right | Bold Title snug next to it */}
      <View style={styles.titleRow}>
        <View
          style={[
            styles.scanButton,
            {
              backgroundColor: isDark ? 'rgba(38, 208, 206, 0.16)' : '#E0F7FA',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.3)' : '#B2EBF2',
            },
          ]}
        >
          <Ionicons name="scan-outline" size={22} color="#00838F" />
        </View>

        <Text
          style={[
            styles.titleText,
            { color: isDark ? '#FFFFFF' : '#082531' },
          ]}
          numberOfLines={2}
        >
          {request.title || 'رنين مغناطيسي على مفصل الركبة'}
        </Text>
      </View>

      {/* 3. Step Description Row: Step Text on Right | Percentage Pill on Left */}
      <View style={styles.stepRow}>
        <Text
          style={[
            styles.stepDescription,
            { color: isDark ? '#94A3B8' : '#475569' },
          ]}
          numberOfLines={1}
        >
          {request.stepDescription ||
            `الخطوة ${doneSteps} من ${totalSteps}: الموافقة معتمدة — تفضل بزيارة المركز لإجراء الفحص`}
        </Text>

        <View
          style={[
            styles.percentPill,
            {
              backgroundColor: isDark
                ? 'rgba(38, 208, 206, 0.16)'
                : '#E0F7FA',
            },
          ]}
        >
          <Text style={styles.percentText}>{percent}%</Text>
        </View>
      </View>

      {/* 4. Segmented Progress Bar: 3 discrete segments (RTL filled from right) */}
      <View style={styles.segmentedTrack}>
        {Array.from({ length: totalSteps }).map((_, index) => {
          const isFilled = index < doneSteps;
          return (
            <View
              key={index}
              style={[
                styles.segment,
                {
                  backgroundColor: isFilled
                    ? '#00838F'
                    : isDark
                      ? 'rgba(255, 255, 255, 0.1)'
                      : '#E2E8F0',
                },
              ]}
            />
          );
        })}
      </View>

      {/* 5. Inner Details Box: Provider (Right) | Expiry (Left) with clear divider */}
      <View
        style={[
          styles.detailsBox,
          {
            backgroundColor: isDark
              ? 'rgba(255, 255, 255, 0.04)'
              : '#F8FAFC',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : '#E2E8F0',
          },
        ]}
      >
        {/* Right Column: Provider */}
        <View style={styles.detailsColRight}>
          <View style={styles.detailsHeaderRow}>
            <Ionicons name="business-outline" size={15} color="#00838F" />
            <Text style={styles.detailsLabel}>مقدم الخدمة المعتمد</Text>
          </View>
          <Text
            style={[
              styles.detailsValue,
              { color: isDark ? '#FFFFFF' : '#082531' },
            ]}
            numberOfLines={1}
          >
            {request.providerName || 'مركز النيل للأشعة التخصصي'}
          </Text>
        </View>

        {/* Vertical Divider */}
        <View
          style={[
            styles.detailsDivider,
            {
              backgroundColor: isDark
                ? 'rgba(255, 255, 255, 0.12)'
                : '#E2E8F0',
            },
          ]}
        />

        {/* Left Column: Expiry */}
        <View style={styles.detailsColLeft}>
          <View style={styles.detailsHeaderRow}>
            <Ionicons name="calendar-outline" size={15} color="#059669" />
            <Text style={styles.detailsLabel}>صلاحية الإحالة</Text>
          </View>
          <Text
            style={[
              styles.detailsValue,
              { color: isDark ? '#FFFFFF' : '#082531' },
            ]}
            numberOfLines={1}
          >
            {request.expiryDate || '18 نوفمبر 2026 (سارية)'}
          </Text>
        </View>
      </View>

      {/* 6. Footer: "صادرة من: وحدة طب أسرة العرب" on Right | "عرض تصريح الإحالة" on Left */}
      <View style={styles.footerRow}>
        <View style={styles.sourceUnitRow}>
          <Ionicons name="git-network-outline" size={16} color="#64748B" />
          <Text style={styles.sourceUnitText} numberOfLines={1}>
            صادرة من: {request.issuedUnitName || 'وحدة طب أسرة العرب'}
          </Text>
        </View>

        <Pressable
          style={[
            styles.actionPill,
            {
              backgroundColor: isDark
                ? 'rgba(38, 208, 206, 0.16)'
                : '#E0F7FA',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.3)' : '#B2EBF2',
            },
          ]}
          onPress={onPress}
        >
          <Text style={styles.actionPillText}>عرض تصريح الإحالة</Text>
          <Ionicons name="chevron-back" size={14} color="#00838F" />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    padding: spacing.md,
    borderWidth: 1,
    shadowColor: '#0A2A3A',
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    gap: 10,
  },
  // Top Row
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 5,
    overflow: 'hidden',
  },
  metaId: {
    color: '#00838F',
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  metaDot: {
    color: '#94A3B8',
    fontSize: 10,
  },
  metaCategory: {
    color: '#64748B',
    fontSize: 11,
    fontFamily: fonts.regular,
    flexShrink: 1,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  statusText: {
    fontSize: 10.5,
    fontFamily: fonts.bold,
  },
  // Title Row
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  titleText: {
    fontSize: 16.5,
    fontFamily: fonts.bold,
    textAlign: 'right',
    writingDirection: 'rtl',
    flexShrink: 1,
    lineHeight: 24,
  },
  scanButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  // Step Row
  stepRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  stepDescription: {
    fontSize: 11.5,
    fontFamily: fonts.medium,
    textAlign: 'right',
    writingDirection: 'rtl',
    flex: 1,
  },
  percentPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  percentText: {
    color: '#00838F',
    fontSize: 11.5,
    fontFamily: fonts.bold,
  },
  // Segmented Progress Bar
  segmentedTrack: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 2,
    marginBottom: 2,
  },
  segment: {
    flex: 1,
    height: 6,
    borderRadius: 3,
  },
  // Inner Details Box
  detailsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginTop: 4,
  },
  detailsColRight: {
    flex: 1.25,
    gap: 3,
  },
  detailsColLeft: {
    flex: 1,
    gap: 3,
  },
  detailsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  detailsLabel: {
    color: '#64748B',
    fontSize: 11,
    fontFamily: fonts.medium,
    textAlign: 'right',
  },
  detailsValue: {
    fontSize: 12.5,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  detailsDivider: {
    width: 1,
    alignSelf: 'stretch',
    marginHorizontal: 10,
    marginVertical: 2,
  },
  // Footer
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    gap: 8,
  },
  sourceUnitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  sourceUnitText: {
    color: '#64748B',
    fontSize: 11.5,
    fontFamily: fonts.medium,
  },
  actionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  actionPillText: {
    color: '#00838F',
    fontSize: 12,
    fontFamily: fonts.bold,
  },
});
