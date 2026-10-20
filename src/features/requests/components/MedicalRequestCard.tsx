import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, radii, useThemeStore } from '@/core/theme';
import type { MedicalRequest } from '../entities/MedicalRequest';

type MedicalRequestCardProps = {
  request: MedicalRequest;
  onPress: () => void;
};

export function MedicalRequestCard({ request, onPress }: MedicalRequestCardProps) {
  const { colors, isDark } = useThemeStore();
  const percent = Math.round((request.stepsDone / request.stepsTotal) * 100);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: isDark ? colors.surface : '#FFFFFF',
          borderColor: isDark ? 'rgba(38, 208, 206, 0.18)' : '#E2E8F0',
          transform: [{ scale: pressed ? 0.985 : 1 }],
        },
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`طلب ${request.title}`}
    >
      {/* 1. Top Meta Row: Status Badge on Left, ID & Category on Right (in RTL) */}
      <View style={styles.topMetaRow}>
        <View style={styles.idMetaBlock}>
          <Text
            style={[styles.idTag, { color: isDark ? '#26D0CE' : '#00838F' }]}
          >
            {request.id}
          </Text>
          <Text style={styles.dotSeparator}>•</Text>
          <Text
            style={[styles.categoryTag, { color: isDark ? colors.textMuted : '#64748B' }]}
            numberOfLines={1}
          >
            {request.category}
          </Text>
        </View>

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
              styles.statusPulseDot,
              { backgroundColor: request.statusColor },
            ]}
          />
          <Text
            style={[styles.statusText, { color: request.statusColor }]}
          >
            {request.statusLabel}
          </Text>
        </View>
      </View>

      {/* 2. Main Title Row: Icon on Right, Full Title on Left (in RTL) */}
      <View style={styles.titleRow}>
        <View
          style={[
            styles.iconWrapper,
            {
              backgroundColor: isDark
                ? 'rgba(38, 208, 206, 0.15)'
                : '#E0F7FA',
              borderColor: isDark
                ? 'rgba(38, 208, 206, 0.3)'
                : '#B2EBF2',
            },
          ]}
        >
          <Ionicons
            name={request.iconName}
            size={20}
            color={isDark ? '#26D0CE' : '#00838F'}
          />
        </View>

        <Text
          style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}
          numberOfLines={2}
        >
          {request.title}
        </Text>
      </View>

      {/* 3. Progress Stepper Segment */}
      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text
            style={[styles.stepDoneCount, { color: isDark ? '#FFFFFF' : '#082531' }]}
          >
            الخطوة {request.stepsDone} من {request.stepsTotal}: {request.currentStepDescription}
          </Text>
          <View
            style={[
              styles.percentPill,
              {
                backgroundColor: isDark
                  ? 'rgba(38, 208, 206, 0.15)'
                  : '#E0F7FA',
              },
            ]}
          >
            <Text
              style={[styles.percentText, { color: isDark ? '#26D0CE' : '#00838F' }]}
            >
              {percent}%
            </Text>
          </View>
        </View>

        {/* 3-segment progress indicator track */}
        <View style={styles.segmentTrack}>
          {Array.from({ length: request.stepsTotal }).map((_, idx) => {
            const isCompleted = idx < request.stepsDone;
            const isCurrent = idx === request.stepsDone - 1 && request.status !== 'completed';

            return (
              <View
                key={idx}
                style={[
                  styles.segmentBar,
                  {
                    backgroundColor: isCompleted
                      ? isDark
                        ? '#26D0CE'
                        : '#00838F'
                      : isDark
                        ? 'rgba(255, 255, 255, 0.08)'
                        : '#E2E8F0',
                    borderWidth: isCurrent ? 1 : 0,
                    borderColor: isDark ? '#26D0CE' : '#00838F',
                  },
                ]}
              />
            );
          })}
        </View>
      </View>

      {/* 4. Clinical & Provider Info Grid */}
      <View
        style={[
          styles.detailsGrid,
          {
            backgroundColor: isDark
              ? 'rgba(255, 255, 255, 0.03)'
              : '#F8FAFC',
            borderColor: isDark
              ? 'rgba(255, 255, 255, 0.06)'
              : '#EDF2F7',
          },
        ]}
      >
        <View style={styles.detailItem}>
          <View style={styles.detailIconWrap}>
            <Ionicons
              name="business-outline"
              size={14}
              color={isDark ? '#26D0CE' : '#00838F'}
            />
          </View>
          <View style={styles.detailTexts}>
            <Text style={styles.detailLabel}>مقدم الخدمة المعتمد</Text>
            <Text
              style={[styles.detailValue, { color: isDark ? '#FFFFFF' : '#082531' }]}
              numberOfLines={2}
            >
              {request.providerName}
            </Text>
          </View>
        </View>

        <View style={styles.dividerVertical} />

        <View style={styles.detailItem}>
          <View style={styles.detailIconWrap}>
            <Ionicons
              name="calendar-outline"
              size={14}
              color={isDark ? '#10B981' : '#059669'}
            />
          </View>
          <View style={styles.detailTexts}>
            <Text style={styles.detailLabel}>صلاحية الإحالة</Text>
            <Text
              style={[styles.detailValue, { color: isDark ? '#E2E8F0' : '#1E293B' }]}
              numberOfLines={2}
            >
              {request.expiryDate}
            </Text>
          </View>
        </View>
      </View>

      {/* 5. Bottom Action Bar */}
      <View
        style={[
          styles.cardFooter,
          {
            borderTopColor: isDark
              ? 'rgba(255, 255, 255, 0.06)'
              : '#F1F5F9',
          },
        ]}
      >
        <View style={styles.referralSource}>
          <Ionicons
            name="git-branch-outline"
            size={13}
            color={isDark ? colors.textMuted : '#64748B'}
          />
          <Text
            style={[styles.sourceText, { color: isDark ? colors.textMuted : '#64748B' }]}
          >
            صادرة من: {request.referralUnit}
          </Text>
        </View>

        <View style={styles.actionBtnRow}>
          <Text
            style={[styles.actionBtnText, { color: isDark ? '#26D0CE' : '#00838F' }]}
          >
            عرض تصريح الإحالة
          </Text>
          <View
            style={[
              styles.actionChevronWrap,
              {
                backgroundColor: isDark
                  ? 'rgba(38, 208, 206, 0.15)'
                  : '#E0F7FA',
              },
            ]}
          >
            <Ionicons
              name="chevron-back"
              size={13}
              color={isDark ? '#26D0CE' : '#00838F'}
            />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
    gap: 10,
    shadowColor: '#0A2A3A',
    shadowOpacity: 0.04,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
    overflow: 'hidden',
  },
  topMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  idMetaBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flex: 1,
    flexWrap: 'nowrap',
    overflow: 'hidden',
  },
  idTag: {
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  dotSeparator: {
    fontSize: 10,
    color: '#94A3B8',
  },
  categoryTag: {
    fontSize: 11,
    fontFamily: fonts.regular,
    flexShrink: 1,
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
  statusPulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 10.5,
    fontFamily: fonts.bold,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontFamily: fonts.bold,
    textAlign: 'right',
    flex: 1,
    lineHeight: 22,
  },
  progressSection: {
    gap: 6,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  stepDoneCount: {
    fontSize: 11.5,
    fontFamily: fonts.medium,
    flex: 1,
    textAlign: 'right',
  },
  percentPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: radii.pill,
  },
  percentText: {
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  segmentTrack: {
    flexDirection: 'row',
    gap: 5,
    height: 5,
  },
  segmentBar: {
    flex: 1,
    borderRadius: radii.pill,
  },
  detailsGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 9,
    borderRadius: 13,
    borderWidth: 1,
  },
  detailItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailIconWrap: {
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailTexts: {
    flex: 1,
    gap: 1,
  },
  detailLabel: {
    fontSize: 9.5,
    fontFamily: fonts.medium,
    color: '#64748B',
    textAlign: 'right',
  },
  detailValue: {
    fontSize: 11,
    fontFamily: fonts.bold,
    textAlign: 'right',
    lineHeight: 15,
  },
  dividerVertical: {
    width: 1,
    height: 28,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 6,
    borderTopWidth: 1,
  },
  referralSource: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sourceText: {
    fontSize: 10.5,
    fontFamily: fonts.medium,
  },
  actionBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionBtnText: {
    fontSize: 11.5,
    fontFamily: fonts.bold,
  },
  actionChevronWrap: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
