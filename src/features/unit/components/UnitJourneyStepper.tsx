import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';
import type { HealthUnit } from '../entities/HealthUnit';

type UnitJourneyStepperProps = {
  steps: HealthUnit['journeySteps'];
};

export function UnitJourneyStepper({ steps }: UnitJourneyStepperProps) {
  const isDark = useThemeStore((state) => state.isDark);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: isDark ? '#061E28' : '#FFFFFF',
          borderColor: isDark ? 'rgba(38, 208, 206, 0.22)' : 'rgba(0, 131, 143, 0.1)',
        },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View
          style={[
            styles.badgePill,
            {
              backgroundColor: isDark ? 'rgba(38, 208, 206, 0.12)' : 'rgba(0, 131, 143, 0.08)',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.25)' : 'rgba(0, 131, 143, 0.15)',
            },
          ]}
        >
          <Ionicons
            name="trail-sign-outline"
            size={13}
            color={isDark ? '#26D0CE' : '#00838F'}
          />
          <Text style={[styles.badgeText, { color: isDark ? '#26D0CE' : '#00838F' }]}>
            دليل الرعاية المتكامل
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
          رحلة الحصول على الخدمة
        </Text>
      </View>

      {/* Stepper Timeline List */}
      <View style={styles.stepsContainer}>
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const isActive = step.isCurrent;

          return (
            <View key={step.stepNumber} style={styles.stepRow}>
              {/* Step Content Text (Aligned to right in RTL) */}
              <View style={styles.stepContent}>
                <View style={styles.titleWrap}>
                  <Text
                    style={[
                      styles.stepTitle,
                      { color: isDark ? '#FFFFFF' : '#082531' },
                    ]}
                  >
                    {step.title}
                  </Text>
                  {isActive && (
                    <View
                      style={[
                        styles.currentBadge,
                        {
                          backgroundColor: isDark ? 'rgba(38, 208, 206, 0.2)' : '#E0F7FA',
                          borderColor: isDark ? '#26D0CE' : '#00838F',
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.currentBadgeText,
                          { color: isDark ? '#26D0CE' : '#00838F' },
                        ]}
                      >
                        أنت هنا
                      </Text>
                    </View>
                  )}
                </View>

                <Text
                  style={[
                    styles.stepDesc,
                    { color: isDark ? '#94A3B8' : '#64748B' },
                  ]}
                >
                  {step.description}
                </Text>
              </View>

              {/* Number Badge with Vertical Line */}
              <View style={styles.indicatorCol}>
                <View
                  style={[
                    styles.numberBadge,
                    {
                      backgroundColor: isActive
                        ? isDark
                          ? '#26D0CE'
                          : '#00838F'
                        : isDark
                        ? '#0A2D3C'
                        : '#F1F5F9',
                      borderColor: isActive
                        ? isDark
                          ? '#26D0CE'
                          : '#00838F'
                        : isDark
                        ? 'rgba(148, 163, 184, 0.25)'
                        : '#CBD5E1',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.numberText,
                      {
                        color: isActive
                          ? '#FFFFFF'
                          : isDark
                          ? '#94A3B8'
                          : '#64748B',
                      },
                    ]}
                  >
                    {step.stepNumber}
                  </Text>
                </View>

                {!isLast && (
                  <View
                    style={[
                      styles.connectorLine,
                      {
                        backgroundColor: isActive
                          ? isDark
                            ? 'rgba(38, 208, 206, 0.5)'
                            : '#00838F'
                          : isDark
                          ? 'rgba(148, 163, 184, 0.2)'
                          : '#E2E8F0',
                      },
                    ]}
                  />
                )}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 14,
    shadowColor: '#002B36',
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: fonts.semiBold,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: fonts.bold,
  },
  stepsContainer: {
    gap: 0,
    paddingTop: 4,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    gap: 12,
  },
  indicatorCol: {
    alignItems: 'center',
    width: 32,
  },
  numberBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  numberText: {
    fontSize: 13,
    fontFamily: fonts.bold,
  },
  connectorLine: {
    width: 2,
    height: 44,
    marginVertical: 2,
  },
  stepContent: {
    flex: 1,
    alignItems: 'flex-end',
    paddingBottom: 20,
  },
  titleWrap: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    marginBottom: 3,
  },
  stepTitle: {
    fontSize: 14,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  currentBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  currentBadgeText: {
    fontSize: 10,
    fontFamily: fonts.bold,
  },
  stepDesc: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 18,
    textAlign: 'right',
  },
});
