import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';
import type { HealthUnit } from '../entities/HealthUnit';

type UnitReferralsCardProps = {
  referrals: HealthUnit['activeReferrals'];
};

export function UnitReferralsCard({ referrals }: UnitReferralsCardProps) {
  const router = useRouter();
  const isDark = useThemeStore((state) => state.isDark);

  const handleNavigateRequests = () => {
    router.push('/(app)/requests');
  };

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
      {/* Header: Title + Link to Requests */}
      <View style={styles.header}>
        <Pressable
          style={styles.viewAllBtn}
          onPress={handleNavigateRequests}
          accessibilityRole="button"
          accessibilityLabel="عرض كافة الإحالات والطلبات"
        >
          <Ionicons
            name="chevron-back"
            size={14}
            color={isDark ? '#26D0CE' : '#00838F'}
          />
          <Text style={[styles.viewAllText, { color: isDark ? '#26D0CE' : '#00838F' }]}>
            عرض الطلبات
          </Text>
        </Pressable>

        <Text style={[styles.sectionTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
          الإحالات النشطة
        </Text>
      </View>

      {/* Referrals List */}
      <View style={styles.list}>
        {referrals.map((item, index) => {
          const isLast = index === referrals.length - 1;

          // Status colors
          const statusBg =
            item.status === 'active'
              ? isDark
                ? 'rgba(34, 197, 94, 0.15)'
                : '#DCFCE7'
              : item.status === 'pending'
              ? isDark
                ? 'rgba(234, 179, 8, 0.15)'
                : '#FEF9C3'
              : isDark
              ? 'rgba(38, 208, 206, 0.15)'
              : '#E0F2FE';

          const statusColor =
            item.status === 'active'
              ? isDark
                ? '#4ADE80'
                : '#16A34A'
              : item.status === 'pending'
              ? isDark
                ? '#FACC15'
                : '#CA8A04'
              : isDark
              ? '#38BDF8'
              : '#0284C7';

          return (
            <View key={item.id}>
              <Pressable
                style={styles.itemRow}
                onPress={handleNavigateRequests}
                accessibilityRole="button"
                accessibilityLabel={`${item.serviceName} - ${item.statusLabel}`}
              >
                {/* Status Badge on Left */}
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: statusBg },
                  ]}
                >
                  <Text style={[styles.statusText, { color: statusColor }]}>
                    {item.statusLabel}
                  </Text>
                </View>

                {/* Details in Center/Right */}
                <View style={styles.itemInfo}>
                  <Text
                    style={[
                      styles.serviceName,
                      { color: isDark ? '#FFFFFF' : '#082531' },
                    ]}
                  >
                    {item.serviceName}
                  </Text>
                  <View style={styles.metaRow}>
                    <Text
                      style={[
                        styles.providerText,
                        { color: isDark ? '#94A3B8' : '#64748B' },
                      ]}
                    >
                      {item.providerName}
                    </Text>
                    <Text
                      style={[
                        styles.refCode,
                        { color: isDark ? '#64748B' : '#94A3B8' },
                      ]}
                    >
                      {item.referenceNumber}
                    </Text>
                  </View>
                </View>

                {/* Referral Icon on Right */}
                <View
                  style={[
                    styles.iconCircle,
                    {
                      backgroundColor: isDark
                        ? 'rgba(38, 208, 206, 0.12)'
                        : '#E0F7FA',
                    },
                  ]}
                >
                  <Ionicons
                    name="document-text-outline"
                    size={18}
                    color={isDark ? '#26D0CE' : '#00838F'}
                  />
                </View>
              </Pressable>

              {!isLast && (
                <View
                  style={[
                    styles.divider,
                    {
                      backgroundColor: isDark
                        ? 'rgba(148, 163, 184, 0.12)'
                        : '#F1F5F9',
                    },
                  ]}
                />
              )}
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
    gap: 12,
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
  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewAllText: {
    fontSize: 12,
    fontFamily: fonts.semiBold,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: fonts.bold,
  },
  list: {
    gap: 2,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    gap: 10,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemInfo: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 2,
  },
  serviceName: {
    fontSize: 13,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  metaRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
  },
  providerText: {
    fontSize: 11,
    fontFamily: fonts.medium,
  },
  refCode: {
    fontSize: 10,
    fontFamily: fonts.regular,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  divider: {
    height: 1,
  },
});
