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
  providerLabel: string;
  contributionLabel?: string;
  /** Full progress sentence, e.g. "2 من 3 خطوات" */
  stepsProgressLabel: string;
  onPress?: () => void;
};

/**
 * White request card used on Home matching 1:1 reference mockup:
 * - Top row: Title and icon badge on right, status pill on left.
 * - Progress bar with steps and percentage.
 * - Provider and contribution footer.
 */
export function RequestSummaryCard({
  request,
  providerLabel,
  contributionLabel,
  stepsProgressLabel,
  onPress,
}: RequestSummaryCardProps) {
  const status = getRequestStatusPresentation(request.status);
  const percent = getRequestProgressPercent(request.stepsDone, request.stepsTotal);
  const { colors, isDark } = useThemeStore();

  return (
    <Pressable
      style={[
        styles.card,
        {
          backgroundColor: isDark ? colors.surface : '#FFFFFF',
          borderColor: isDark ? colors.border : '#EDF2F7',
        },
      ]}
      onPress={onPress}
    >
      {/* Top Row: Title/Category on Right, Status Badge on Left */}
      <View style={styles.topRow}>
        <View style={styles.titleBlock}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.16)' : '#E0F7FA' },
            ]}
          >
            <Ionicons name="document-text-outline" size={20} color="#00838F" />
          </View>
          <View style={styles.titleTexts}>
            <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}>
              {request.title}
            </Text>
            <Text style={[styles.meta, { color: isDark ? colors.textMuted : '#64748B' }]}>
              {request.category} · {request.id}
            </Text>
          </View>
        </View>

        <View style={[styles.statusBadge, { backgroundColor: status.backgroundColor }]}>
          <Text style={[styles.statusText, { color: status.textColor }]}>
            {status.labelAr}
          </Text>
        </View>
      </View>

      {/* Progress Header */}
      <View style={styles.progressHeader}>
        <Text style={[styles.steps, { color: isDark ? '#FFFFFF' : '#082531' }]}>
          {stepsProgressLabel}
        </Text>
        <Text style={styles.percent}>{percent}%</Text>
      </View>
      <View
        style={[
          styles.progressTrack,
          { backgroundColor: isDark ? colors.surfaceSubtle : '#E6EEF2' },
        ]}
      >
        <View style={[styles.progressFill, { width: `${percent}%` }]} />
      </View>

      {/* Footer: Provider (Right) | Chevron (Left) - (Money removed per user request) */}
      <View
        style={[
          styles.footer,
          { borderTopColor: isDark ? colors.border : '#EDF2F7' },
        ]}
      >
        <View style={styles.providerCol}>
          <Text style={styles.footerLabel}>{providerLabel}</Text>
          <Text
            style={[styles.footerValue, { color: isDark ? '#FFFFFF' : '#082531' }]}
            numberOfLines={1}
          >
            {request.providerName}
          </Text>
        </View>

        <View style={styles.spacer} />

        <View
          style={[
            styles.chevron,
            { backgroundColor: isDark ? colors.surfaceSubtle : '#F1F5F9' },
          ]}
        >
          <Ionicons
            name="chevron-back"
            size={16}
            color={isDark ? colors.textMuted : '#64748B'}
          />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    shadowColor: '#0A2A3A',
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  statusText: {
    fontSize: 11.5,
    fontFamily: fonts.bold,
  },
  titleBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleTexts: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 16.5,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  meta: {
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'right',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  steps: {
    fontSize: 12.5,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  percent: {
    color: '#00838F',
    fontSize: 12.5,
    fontFamily: fonts.bold,
    textAlign: 'left',
  },
  progressTrack: {
    height: 7,
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#00838F',
    borderRadius: radii.pill,
  },
  footer: {
    marginTop: spacing.xs,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  providerCol: {
    gap: 2,
    flex: 1,
  },
  spacer: {
    flex: 0.1,
  },
  footerLabel: {
    color: '#64748B',
    fontSize: 11,
    fontFamily: fonts.medium,
    textAlign: 'right',
  },
  footerValue: {
    fontSize: 13,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  chevron: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
