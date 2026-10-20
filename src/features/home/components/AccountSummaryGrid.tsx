import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';
import type { HomeSummaryMetrics } from '@/domain/entities/HomeDashboard';

type AccountSummaryGridProps = {
  summary: HomeSummaryMetrics;
  labels: {
    sectionTitle: string;
    sectionSubtitle?: string;
    family: string;
    familyHint?: string;
    activeRequests: string;
    activeRequestsHint?: string;
    coverage: string;
    coverageHint?: string;
    coverageActive: string;
    dueContribution?: string;
    dueContributionHint?: string;
  };
};

/**
 * Clean, compact 2×2 metric tiles — eliminates bulky boxes and redundant captions.
 */
export function AccountSummaryGrid({ summary, labels }: AccountSummaryGridProps) {
  const { isDark } = useThemeStore();

  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
        {labels.sectionTitle}
      </Text>

      <View style={styles.grid}>
        <CompactStatTile
          icon="document-text-outline"
          value={String(summary.activeRequestsCount)}
          title={labels.activeRequests}
        />
        <CompactStatTile
          icon="people-outline"
          value={String(summary.familyMembersCount)}
          title={labels.family}
        />
        <CompactStatTile
          icon="shield-checkmark-outline"
          value={labels.coverageActive}
          valueColor="#10B981"
          title={labels.coverage}
        />
      </View>
    </View>
  );
}

function CompactStatTile({
  icon,
  value,
  valueColor,
  title,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  valueColor?: string;
  title: string;
}) {
  const { colors, isDark } = useThemeStore();

  return (
    <View
      style={[
        styles.tile,
        {
          backgroundColor: isDark ? colors.surface : '#FFFFFF',
          borderColor: isDark ? colors.border : '#EDF2F7',
        },
      ]}
    >
      <View
        style={[
          styles.tileIcon,
          { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.14)' : '#F0FDFA' },
        ]}
      >
        <Ionicons name={icon} size={20} color="#00838F" />
      </View>
      <Text
        style={[
          styles.tileValue,
          { color: valueColor ?? (isDark ? '#FFFFFF' : '#082531') },
        ]}
        numberOfLines={1}
      >
        {value}
      </Text>
      <Text
        style={[styles.tileTitle, { color: isDark ? colors.textMuted : '#64748B' }]}
        numberOfLines={1}
      >
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 10,
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 19,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  grid: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  tile: {
    flex: 1,
    flexBasis: 0,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderWidth: 1,
    shadowColor: '#0A2A3A',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    gap: 3,
  },
  tileIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  tileValue: {
    fontSize: 16,
    fontFamily: fonts.bold,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  tileTitle: {
    fontSize: 11,
    fontFamily: fonts.medium,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
});
