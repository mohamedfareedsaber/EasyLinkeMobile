import { useState } from 'react';
import {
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
import { mockHealthUnit } from '../mock/mockHealthUnit';

export function UnitScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useThemeStore();
  const [bookingModalVisible, setBookingModalVisible] = useState(false);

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

        {/* 1. Hero Unit Card with Stylized Map, Status & Quick Actions */}
        <UnitHeroCard unit={mockHealthUnit} />

        {/* 2. Assigned Family Doctor Profile Card */}
        <FamilyDoctorCard
          doctor={mockHealthUnit.assignedDoctor}
          onBookAppointment={() => setBookingModalVisible(true)}
        />

        {/* 3. Care & Referral Journey Stepper (رحلة الحصول على الخدمة) */}
        <UnitJourneyStepper steps={mockHealthUnit.journeySteps} />

        {/* 4. Active Referrals Issued by This Unit (الإحالات النشطة) */}
        <UnitReferralsCard referrals={mockHealthUnit.activeReferrals} />

        {/* 5. Unit Clinics & Medical Services (الخدمات والعيادات المتاحة) */}
        <UnitServicesGrid services={mockHealthUnit.services} />
      </ScrollView>

      {/* Luxury Custom Modal for Doctor Appointment Confirmation */}
      <AppointmentBookingModal
        visible={bookingModalVisible}
        onClose={() => setBookingModalVisible(false)}
        doctor={mockHealthUnit.assignedDoctor}
        unitName={mockHealthUnit.name}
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
