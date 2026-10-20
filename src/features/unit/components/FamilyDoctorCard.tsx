import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';
import type { HealthUnit } from '../entities/HealthUnit';

type FamilyDoctorCardProps = {
  doctor: HealthUnit['assignedDoctor'];
  onBookAppointment?: () => void;
};

export function FamilyDoctorCard({ doctor, onBookAppointment }: FamilyDoctorCardProps) {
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
      {/* Header Row: Title & Certified Badge */}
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
            name="medical"
            size={13}
            color={isDark ? '#26D0CE' : '#00838F'}
          />
          <Text style={[styles.badgeText, { color: isDark ? '#26D0CE' : '#00838F' }]}>
            طبيبك المسؤول المعتمد
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
          طبيب الأسرة
        </Text>
      </View>

      {/* Doctor Info Row */}
      <View style={styles.doctorRow}>
        {/* Doctor Details */}
        <View style={styles.doctorInfo}>
          <Text style={[styles.doctorName, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {doctor.name}
          </Text>
          <Text style={[styles.doctorTitle, { color: isDark ? '#94A3B8' : '#64748B' }]}>
            {doctor.title}
          </Text>

          <View style={styles.clinicRow}>
            <Ionicons
              name="business-outline"
              size={14}
              color={isDark ? '#26D0CE' : '#00838F'}
            />
            <Text style={[styles.clinicText, { color: isDark ? '#C5D8E2' : '#3F5967' }]}>
              {doctor.clinicName}
            </Text>
          </View>
        </View>

        {/* Doctor Avatar Emblem */}
        <View
          style={[
            styles.avatarBadge,
            {
              backgroundColor: isDark ? 'rgba(38, 208, 206, 0.12)' : '#E0F7FA',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.28)' : '#B2EBF2',
            },
          ]}
        >
          <Ionicons
            name="person"
            size={28}
            color={isDark ? '#26D0CE' : '#00838F'}
          />
        </View>
      </View>

      {/* Doctor Schedule Banner */}
      <View
        style={[
          styles.scheduleBanner,
          {
            backgroundColor: isDark ? 'rgba(2, 44, 59, 0.55)' : '#F8FAFC',
            borderColor: isDark ? 'rgba(38, 208, 206, 0.15)' : '#E2E8F0',
          },
        ]}
      >
        <Ionicons
          name="time-outline"
          size={16}
          color={isDark ? '#26D0CE' : '#00838F'}
        />
        <View style={styles.scheduleTextWrap}>
          <Text style={[styles.scheduleLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>
            مواعيد التواجد بالعيادة
          </Text>
          <Text style={[styles.scheduleValue, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {doctor.scheduleDays}
          </Text>
        </View>
      </View>

      {/* Two Stats Pill Cards: Last Visit & Next Appointment */}
      <View style={styles.statsRow}>
        {/* Next Appointment */}
        <View
          style={[
            styles.statCard,
            {
              backgroundColor: isDark ? 'rgba(38, 208, 206, 0.08)' : '#F0FDFA',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.25)' : '#CCFBF1',
            },
          ]}
        >
          <Text style={[styles.statLabel, { color: isDark ? '#26D0CE' : '#0F766E' }]}>
            الموعد القادم
          </Text>
          <Text style={[styles.statValue, { color: isDark ? '#FFFFFF' : '#0F766E' }]}>
            {doctor.nextAppointmentDate}
          </Text>
        </View>

        {/* Last Visit */}
        <View
          style={[
            styles.statCard,
            {
              backgroundColor: isDark ? 'rgba(2, 44, 59, 0.5)' : '#F8FAFC',
              borderColor: isDark ? 'rgba(148, 163, 184, 0.2)' : '#E2E8F0',
            },
          ]}
        >
          <Text style={[styles.statLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>
            آخر كشف
          </Text>
          <Text style={[styles.statValue, { color: isDark ? '#CBD5E1' : '#334155' }]}>
            {doctor.lastVisitDate}
          </Text>
        </View>
      </View>

      {/* Appointment Booking CTA */}
      <Pressable
        style={[
          styles.ctaBtn,
          {
            backgroundColor: isDark ? 'rgba(38, 208, 206, 0.14)' : '#F0FDFA',
            borderColor: isDark ? 'rgba(38, 208, 206, 0.35)' : '#99F6E4',
          },
        ]}
        onPress={onBookAppointment}
        accessibilityRole="button"
        accessibilityLabel="حجز موعد كشف مع طبيب الأسرة"
      >
        <Ionicons
          name="calendar-outline"
          size={16}
          color={isDark ? '#26D0CE' : '#0D9488'}
        />
        <Text style={[styles.ctaBtnText, { color: isDark ? '#26D0CE' : '#0F766E' }]}>
          حجز موعد كشف مع طبيب الأسرة
        </Text>
        <Ionicons
          name="chevron-back"
          size={16}
          color={isDark ? '#26D0CE' : '#0D9488'}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 13,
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
  doctorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  doctorInfo: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 2,
  },
  doctorName: {
    fontSize: 17,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  doctorTitle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'right',
  },
  clinicRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
  },
  clinicText: {
    fontSize: 12,
    fontFamily: fonts.medium,
  },
  avatarBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scheduleBanner: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
  },
  scheduleTextWrap: {
    flex: 1,
    alignItems: 'flex-end',
  },
  scheduleLabel: {
    fontSize: 11,
    fontFamily: fonts.medium,
  },
  scheduleValue: {
    fontSize: 12,
    fontFamily: fonts.bold,
    marginTop: 1,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  statLabel: {
    fontSize: 11,
    fontFamily: fonts.medium,
  },
  statValue: {
    fontSize: 12,
    fontFamily: fonts.bold,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
  },
  ctaBtnText: {
    fontSize: 13,
    fontFamily: fonts.bold,
  },
});
