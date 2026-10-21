import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { fonts, radii, spacing, useThemeStore } from '@/core/theme';
import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';
import { AccountSummaryGrid } from '@/features/home/components/AccountSummaryGrid';
import { DigitalInsuranceCard } from '@/features/home/components/DigitalInsuranceCard';
import { NextAppointmentCard } from '@/features/home/components/NextAppointmentCard';
import { RequestSummaryCard } from '@/features/home/components/RequestSummaryCard';
import { useHomeDashboard } from '@/features/home/hooks/useHomeDashboard';
import { mockActiveRequests } from '@/data/mock/mockHomeDashboard';
import { RequestDetailModal } from '@/features/requests/components/RequestDetailModal';
import type { MedicalRequest } from '@/features/requests/entities/MedicalRequest';
import { mockMedicalRequests } from '@/features/requests/mock/mockRequestsData';
import type { ServiceRequest } from '@/domain/entities/ServiceRequest';

import { useState } from 'react';
import { useNotificationsStore } from '@/core/notifications/notificationsStore';
import { useNotificationPolling } from '@/core/notifications/useNotificationPolling';
import { NotificationsModal } from '@/features/account/components/NotificationsModal';

/**
 * Home product screen — composition only; data via useHomeDashboard + session beneficiary.
 */
export function HomeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const beneficiary = useAuthSessionStore((state) => state.beneficiary);
  const { dashboard, isLoading } = useHomeDashboard();
  const { colors, isDark } = useThemeStore();

  useNotificationPolling();

  const [notificationsVisible, setNotificationsVisible] = useState(false);
  const unreadCount = useNotificationsStore((state) => state.unreadCount);
  const [selectedDetailRequest, setSelectedDetailRequest] = useState<MedicalRequest | null>(null);

  const handleOpenRequestDetail = (req: ServiceRequest) => {
    const matching = mockMedicalRequests.find((m) => m.id === req.id);
    if (matching) {
      setSelectedDetailRequest(matching);
    } else {
      setSelectedDetailRequest({
        id: req.id,
        title: req.title,
        category: req.category,
        iconName: 'scan-outline',
        status: req.status,
        statusLabel: req.statusBadgeLabel || 'تمت الموافقة الطبية',
        statusColor: req.status === 'approved' ? '#059669' : '#00838F',
        statusBg: req.status === 'approved' ? '#ECFDF5' : '#E0F7FA',
        stepsDone: req.stepsDone,
        stepsTotal: req.stepsTotal,
        currentStepDescription: req.stepDescription || '',
        providerName: req.providerName,
        providerAddress: 'ش الشهيد عاطف السادات، حي المناخ، بورسعيد',
        providerPhone: '0663248900',
        referralUnit: req.issuedUnitName || 'وحدة طب أسرة العرب',
        doctorName: 'د. سارة أحمد الشربيني',
        issueDate: '18 أكتوبر 2026',
        expiryDate: req.expiryDate || '18 نوفمبر 2026 (سارية)',
        urgency: 'عاجل',
        preparationNotes: [
          'الصيام التام عن الطعام لمدة 4 إلى 6 ساعات قبل موعد الفحص.',
          'نزع كافة المتعلقات المعدنية والحلي والساعات قبل الدخول لغرفة الرنين.',
          'إحضار بطاقة الرقم القومي وبطاقة التأمين الصحي الشامل والتقارير السابقة إن وجدت.',
        ],
        journey: [
          {
            stepNumber: 1,
            title: 'الفحص والتحويل من طبيب الأسرة',
            subtitle: req.issuedUnitName || 'وحدة طب أسرة العرب',
            date: '18 أكتوبر 2026 • 10:15 ص',
            completed: true,
          },
          {
            stepNumber: 2,
            title: 'اعتماد الموافقة الطبية المركزية',
            subtitle: 'الهيئة العامة للتأمين الصحي الشامل (UHIA)',
            date: '19 أكتوبر 2026 • 02:40 م',
            completed: true,
          },
          {
            stepNumber: 3,
            title: 'إجراء الفحص واستلام التقرير الرقمي',
            subtitle: req.providerName || 'مركز النيل للأشعة التخصصي',
            date: 'بانتظار الحضور خلال فترة الصلاحية',
            completed: false,
            isCurrent: true,
          },
        ],
      });
    }
  };

  if (isLoading || !dashboard || !beneficiary) {
    return (
      <View style={[styles.loading, { paddingTop: insets.top }]}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 96 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top App Bar: Pure, Minimalist Luxury Typography & Notification Button */}
        <View style={styles.topBar}>
          <View style={styles.userSection}>
            <Text style={[styles.timeGreeting, { color: isDark ? '#26D0CE' : '#00838F' }]}>
              {new Date().getHours() < 12 ? 'صباح الخير' : 'مساء الخير'}
            </Text>
            <Text
              style={[styles.beneficiaryName, { color: isDark ? '#FFFFFF' : '#082531' }]}
              numberOfLines={1}
            >
              {beneficiary.fullName}
            </Text>
          </View>

          <Pressable
            style={[
              styles.notificationBtn,
              {
                backgroundColor: isDark ? colors.surface : '#FFFFFF',
                borderColor: isDark ? colors.border : '#EDF2F7',
              },
            ]}
            onPress={() => setNotificationsVisible(true)}
            accessibilityLabel="notifications"
          >
            <Ionicons
              name="notifications-outline"
              size={21}
              color={isDark ? '#FFFFFF' : '#082531'}
            />
            {unreadCount > 0 && <View style={styles.bellDot} />}
          </Pressable>
        </View>

        <DigitalInsuranceCard
          beneficiary={beneficiary}
          cardLabel={t('home.digitalCardLabel')}
          coverageActiveLabel={t('home.coverageActive')}
          insuranceNumberLabel={t('home.insuranceNumber')}
          nationalIdLabel={t('home.nationalId')}
          familyFileLabel={t('home.familyFile')}
          governorateLabel={t('home.governorate')}
        />

        {/* Active Requests Section: Clean Title + View All (No subtitle clutter) */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {t('home.activeRequests')}
          </Text>
          <Pressable
            style={[
              styles.viewAll,
              { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.16)' : '#E0F7FA' },
            ]}
            onPress={() => router.push('/(app)/requests')}
          >
            <Text style={styles.viewAllText}>{t('home.viewAll')}</Text>
            <Ionicons name="chevron-back" size={14} color="#00838F" />
          </Pressable>
        </View>

        <View style={styles.requestsList}>
          {(dashboard.activeRequests && dashboard.activeRequests.length >= 2
            ? dashboard.activeRequests
            : mockActiveRequests
          )
            .slice(0, 2)
            .map((request) => (
              <RequestSummaryCard
                key={request.id}
                request={request}
                providerLabel={t('home.provider')}
                contributionLabel={t('home.contribution')}
                stepsProgressLabel={t('home.stepsProgress', {
                  done: request.stepsDone,
                  total: request.stepsTotal,
                })}
                onPress={() => handleOpenRequestDetail(request)}
              />
            ))}
        </View>

        <AccountSummaryGrid
          summary={dashboard.summary}
          labels={{
            sectionTitle: t('home.summaryTitle'),
            sectionSubtitle: '',
            family: t('home.familyMembers'),
            familyHint: '',
            activeRequests: t('home.summaryActiveRequests'),
            activeRequestsHint: '',
            coverage: t('home.coverageStatus'),
            coverageHint: '',
            coverageActive: t('home.coverageActiveShort'),
          }}
        />

        <NextAppointmentCard
          appointment={dashboard.nextAppointment}
          sectionTitle={t('home.nextAppointment')}
          sectionSubtitle=""
          viewUnitLabel={t('home.viewUnit')}
          onViewUnit={() => router.push('/(app)/unit')}
        />
      </ScrollView>

      <NotificationsModal
        visible={notificationsVisible}
        onClose={() => setNotificationsVisible(false)}
      />

      <RequestDetailModal
        visible={!!selectedDetailRequest}
        request={selectedDetailRequest}
        onClose={() => setSelectedDetailRequest(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.xs,
    paddingBottom: 2,
  },
  userSection: {
    alignItems: 'flex-start',
    gap: 2,
  },
  timeGreeting: {
    fontSize: 13,
    fontFamily: fonts.medium,
    textAlign: 'right',
  },
  beneficiaryName: {
    fontSize: 20,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    shadowColor: '#0A2A3A',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
    position: 'relative',
  },
  bellDot: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#EF4444',
  },
  sectionHeader: {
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
  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radii.pill,
  },
  viewAllText: {
    color: '#00838F',
    fontSize: 12.5,
    fontFamily: fonts.bold,
  },
  requestsList: {
    gap: spacing.sm,
  },
});
