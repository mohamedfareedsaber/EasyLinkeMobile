import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, radii, spacing, useThemeStore } from '@/core/theme';
import type { NextAppointment } from '@/domain/entities/HomeDashboard';

type NextAppointmentCardProps = {
  appointment: NextAppointment;
  sectionTitle: string;
  sectionSubtitle?: string;
  viewUnitLabel: string;
  onViewUnit?: () => void;
  onPressAppointment?: () => void;
};

/** "موعدك القادم" block from Home mockups. */
export function NextAppointmentCard({
  appointment,
  sectionTitle,
  sectionSubtitle,
  viewUnitLabel,
  onViewUnit,
  onPressAppointment,
}: NextAppointmentCardProps) {
  const { colors, isDark } = useThemeStore();

  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={[styles.sectionTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
          {sectionTitle}
        </Text>
        <Pressable
          style={[
            styles.unitLink,
            { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.16)' : '#E0F7FA' },
          ]}
          onPress={onViewUnit}
        >
          <Ionicons name="chevron-back" size={14} color="#00838F" />
          <Text style={styles.unitLinkText}>{viewUnitLabel}</Text>
        </Pressable>
      </View>

      <Pressable
        style={[
          styles.card,
          {
            backgroundColor: isDark ? colors.surface : '#FFFFFF',
            borderColor: isDark ? colors.border : '#EDF2F7',
          },
        ]}
        onPress={onPressAppointment}
      >
        <View
          style={[
            styles.iconBox,
            { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.16)' : '#E0F7FA' },
          ]}
        >
          <Ionicons name="calendar-outline" size={22} color="#00838F" />
        </View>

        <View style={styles.content}>
          <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {appointment.title}
          </Text>
          <Text style={[styles.datetime, { color: isDark ? colors.textMuted : '#64748B' }]}>
            {appointment.datetimeLabel}
          </Text>
          <Text style={styles.unit}>{appointment.unitName}</Text>
        </View>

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
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 19,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  unitLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radii.pill,
  },
  unitLinkText: {
    color: '#00838F',
    fontSize: 12.5,
    fontFamily: fonts.bold,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: 20,
    padding: spacing.md,
    borderWidth: 1,
    shadowColor: '#0A2A3A',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 16,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  datetime: {
    fontSize: 12.5,
    fontFamily: fonts.medium,
    textAlign: 'right',
  },
  unit: {
    color: '#00838F',
    fontSize: 13,
    fontFamily: fonts.semiBold,
    textAlign: 'right',
    marginTop: 1,
  },
  chevron: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
