import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { fonts, radii, spacing, useThemeStore } from '@/core/theme';
import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';
import { repositories } from '@/data';
import { BrandLogo } from '@/shared/ui/BrandLogo';
import type { AccountProfile } from '../entities/AccountData';
import { AccountHeroCard } from '../components/AccountHeroCard';
import { AccountMenuSection, type AccountMenuItem } from '../components/AccountMenuSection';
import { CoverageDetailModal } from '../components/CoverageDetailModal';
import { FamilyMembersModal } from '../components/FamilyMembersModal';
import { LogoutConfirmModal } from '../components/LogoutConfirmModal';
import { MedicalNetworkModal } from '../components/MedicalNetworkModal';
import { MedicalServicesCatalogModal } from '../components/MedicalServicesCatalogModal';
import { NotificationsModal } from '../components/NotificationsModal';
import { SupportContactModal } from '../components/SupportContactModal';
import { mockAccountProfile } from '../mock/mockAccountData';

export function AccountScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, isDark } = useThemeStore();
  const beneficiary = useAuthSessionStore((state) => state.beneficiary);
  const clearSession = useAuthSessionStore((state) => state.clearSession);

  // Merge live beneficiary profile from API me endpoint
  const userProfile: AccountProfile = useMemo(() => ({
    ...mockAccountProfile,
    fullName: beneficiary?.fullName || mockAccountProfile.fullName,
    benefitNumber: beneficiary?.benefitNumber || mockAccountProfile.benefitNumber,
    nationalId: beneficiary?.nationalId || mockAccountProfile.nationalId,
    coverageStatus: beneficiary?.coverageStatus === 'inactive' ? 'inactive' : 'active',
    coverageStatusLabel: beneficiary?.coverageStatus === 'inactive' ? 'التغطية غير سارية' : 'التغطية سارية ومفعلة',
  }), [beneficiary]);

  // Modal visibility states
  const [familyModalVisible, setFamilyModalVisible] = useState(false);
  const [coverageModalVisible, setCoverageModalVisible] = useState(false);
  const [servicesCatalogVisible, setServicesCatalogVisible] = useState(false);
  const [networkModalVisible, setNetworkModalVisible] = useState(false);
  const [notificationsModalVisible, setNotificationsModalVisible] = useState(false);
  const [supportModalVisible, setSupportModalVisible] = useState(false);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  const handleLogoutConfirm = () => {
    setLogoutModalVisible(false);
    void repositories.auth.logout().finally(() => {
      clearSession();
      router.replace('/(auth)/login');
    });
  };

  // Section 1: ملف الانتفاع
  const entitlementItems: AccountMenuItem[] = [
    {
      id: 'coverage',
      title: 'اشتراكي والتغطية',
      subtitle: 'الحالة، جهة العمل وتفاصيل التغطية المعتمدة',
      iconName: 'shield-checkmark-outline',
      onPress: () => setCoverageModalVisible(true),
    },
    {
      id: 'family',
      title: 'أفراد الأسرة',
      subtitle: `الملف العائلي وحالة التغطية (${mockAccountProfile.familyMembersCount} أفراد)`,
      iconName: 'people-outline',
      onPress: () => setFamilyModalVisible(true),
    },
  ];

  // Section 2: الخدمات (كل خيار يفتح شاشته المتخصصة بدقة وجمال)
  const servicesItems: AccountMenuItem[] = [
    {
      id: 'medical-package',
      title: 'حزمة الخدمات الطبية',
      subtitle: 'الخدمات، الإحالات والمستندات المطلوبة',
      iconName: 'medkit-outline',
      onPress: () => setServicesCatalogVisible(true),
    },
    {
      id: 'network',
      title: 'الشبكة الطبية المعتمدة',
      subtitle: 'المستشفيات، المراكز المتخصصة، ومعامل التحاليل',
      iconName: 'location-outline',
      onPress: () => setNetworkModalVisible(true),
    },
    {
      id: 'medical-records',
      title: 'سجل الفحوصات والتقارير الطبية',
      subtitle: 'التقارير المخبرية، نتائج الأشعة والملف الصحي الرقمي',
      iconName: 'document-text-outline',
      onPress: () => router.push('/(app)/requests'),
    },
    {
      id: 'notifications',
      title: 'الإشعارات والتحديثات',
      subtitle: 'مواعيد الكشف والموافقات والرسائل الطبية',
      iconName: 'notifications-outline',
      onPress: () => setNotificationsModalVisible(true),
    },
  ];

  // Section 3: المساعدة
  const helpItems: AccountMenuItem[] = [
    {
      id: 'support',
      title: 'الدعم والتواصل',
      subtitle: `الخط الساخن (${mockAccountProfile.supportHotline}) والمحادثة الفورية`,
      iconName: 'headset-outline',
      onPress: () => setSupportModalVisible(true),
    },
  ];

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 110 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header Bar: Logo on Right in RTL */}
        <View style={styles.topBar}>
          <BrandLogo size={46} />
          <View style={styles.titleSection}>
            <Text style={[styles.screenTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
              حسابي
            </Text>
            <Text style={[styles.screenSubtitle, { color: isDark ? '#26D0CE' : '#00838F' }]}>
              بيانات الانتفاع والخدمات المساندة
            </Text>
          </View>
        </View>

        {/* 1. Account Hero Card */}
        <AccountHeroCard profile={userProfile} />

        {/* 2. Menu Section 1: Entitlement Profile */}
        <AccountMenuSection
          title="ملف الانتفاع"
          items={entitlementItems}
        />

        {/* 3. Menu Section 2: Medical Services & Network */}
        <AccountMenuSection
          title="الخدمات والشبكة المعتمدة"
          items={servicesItems}
        />

        {/* 4. Menu Section 3: Help & Support */}
        <AccountMenuSection
          title="المساعدة"
          items={helpItems}
        />

        {/* 5. Logout Button */}
        <Pressable
          style={[
            styles.logoutBtn,
            {
              backgroundColor: isDark ? 'rgba(239, 68, 68, 0.12)' : '#FEE2E2',
              borderColor: isDark ? 'rgba(239, 68, 68, 0.3)' : '#FCA5A5',
            },
          ]}
          onPress={() => setLogoutModalVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="تسجيل الخروج"
        >
          <Ionicons
            name="log-out-outline"
            size={18}
            color={isDark ? '#EF4444' : '#DC2626'}
          />
          <Text
            style={[
              styles.logoutText,
              { color: isDark ? '#EF4444' : '#DC2626' },
            ]}
            numberOfLines={1}
          >
            تسجيل الخروج
          </Text>
        </Pressable>
      </ScrollView>

      {/* Modals */}
      <FamilyMembersModal
        visible={familyModalVisible}
        onClose={() => setFamilyModalVisible(false)}
        members={mockAccountProfile.familyMembers}
        familyFileId={mockAccountProfile.familyFileId}
      />

      <CoverageDetailModal
        visible={coverageModalVisible}
        onClose={() => setCoverageModalVisible(false)}
        profile={mockAccountProfile}
      />

      <MedicalServicesCatalogModal
        visible={servicesCatalogVisible}
        onClose={() => setServicesCatalogVisible(false)}
      />

      <MedicalNetworkModal
        visible={networkModalVisible}
        onClose={() => setNetworkModalVisible(false)}
      />

      <NotificationsModal
        visible={notificationsModalVisible}
        onClose={() => setNotificationsModalVisible(false)}
      />

      <SupportContactModal
        visible={supportModalVisible}
        onClose={() => setSupportModalVisible(false)}
        hotline={mockAccountProfile.supportHotline}
        whatsApp={mockAccountProfile.supportWhatsApp}
      />

      <LogoutConfirmModal
        visible={logoutModalVisible}
        onClose={() => setLogoutModalVisible(false)}
        onConfirm={handleLogoutConfirm}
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
    gap: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xs,
  },
  titleSection: {
    alignItems: 'flex-start',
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
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    paddingHorizontal: 16,
    borderRadius: radii.pill,
    borderWidth: 1,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  logoutText: {
    fontSize: 14,
    fontFamily: fonts.bold,
  },
});
