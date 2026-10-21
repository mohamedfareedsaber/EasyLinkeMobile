import { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fonts, spacing, useThemeStore } from '@/core/theme';
import { BrandLogo } from '@/shared/ui/BrandLogo';
import { AppointmentBookingModal } from '../components/AppointmentBookingModal';
import { FamilyDoctorCard } from '../components/FamilyDoctorCard';
import { UnitHeroCard } from '../components/UnitHeroCard';
import { UnitJourneyStepper } from '../components/UnitJourneyStepper';
import { UnitReferralsCard } from '../components/UnitReferralsCard';
import { UnitServicesGrid } from '../components/UnitServicesGrid';
import { useUnitData } from '../hooks/useUnitData';

export function UnitScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useThemeStore();
  const { unit, isNotRegistered, isLoading } = useUnitData();
  const [bookingModalVisible, setBookingModalVisible] = useState(false);

  if (isLoading) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }]}>
        <ActivityIndicator color={colors.accent} size="large" />
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 110 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header Bar */}
        <View style={styles.topBar}>
          <View style={styles.titleSection}>
            <Text style={[styles.screenTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
              وحدتي الصحية
            </Text>
            <Text style={[styles.screenSubtitle, { color: isDark ? '#26D0CE' : '#00838F' }]}>
              وحدة طب الأسرة وطبيبك المسؤول
            </Text>
          </View>
          <BrandLogo size={46} />
        </View>

        {isNotRegistered ? (
          <View
            style={{
              padding: 16,
              borderRadius: 16,
              backgroundColor: isDark ? 'rgba(239, 68, 68, 0.12)' : '#FEF2F2',
              borderColor: isDark ? 'rgba(239, 68, 68, 0.3)' : '#FCA5A5',
              borderWidth: 1,
              marginVertical: 8,
            }}
          >
            <Text
              style={{
                fontFamily: fonts.bold,
                fontSize: 15,
                color: isDark ? '#FCA5A5' : '#991B1B',
                textAlign: 'right',
              }}
            >
              غير مسجل على وحدة صحية
            </Text>
            <Text
              style={{
                fontFamily: fonts.medium,
                fontSize: 13,
                color: isDark ? '#E2E8F0' : '#475569',
                textAlign: 'right',
                marginTop: 4,
              }}
            >
              لم يتم تسجيلك بعد على وحدة طب أسرة في منظومة التأمين الصحي الشامل. يرجى التوجه لأقرب مركز رعاية أولية لفتح ملفك العائلي.
            </Text>
          </View>
        ) : null}

        {/* 1. Hero Unit Card with Stylized Map, Status & Quick Actions */}
        <UnitHeroCard unit={unit} />

        {/* 2. Assigned Family Doctor Profile Card */}
        <FamilyDoctorCard
          doctor={unit.assignedDoctor}
          onBookAppointment={() => setBookingModalVisible(true)}
        />

        {/* 3. Care & Referral Journey Stepper (رحلة الحصول على الخدمة) */}
        <UnitJourneyStepper steps={unit.journeySteps} />

        {/* 4. Active Referrals Issued by This Unit (الإحالات النشطة) */}
        <UnitReferralsCard referrals={unit.activeReferrals} />

        {/* 5. Unit Clinics & Medical Services (الخدمات والعيادات المتاحة) */}
        <UnitServicesGrid services={unit.services} />
      </ScrollView>

      {/* Custom Modal for Doctor Appointment Confirmation */}
      <AppointmentBookingModal
        visible={bookingModalVisible}
        onClose={() => setBookingModalVisible(false)}
        doctor={unit.assignedDoctor}
        unitName={unit.name}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 12,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
  titleSection: {
    alignItems: 'flex-end',
    gap: 2,
  },
  screenTitle: {
    fontSize: 22,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  screenSubtitle: {
    fontSize: 13,
    fontFamily: fonts.medium,
    textAlign: 'right',
  },
});
