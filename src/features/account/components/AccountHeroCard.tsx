import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';
import type { AccountProfile } from '../entities/AccountData';

type AccountHeroCardProps = {
  profile: AccountProfile;
};

export function AccountHeroCard({ profile }: AccountHeroCardProps) {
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
      {/* Top Profile Main Row */}
      <View style={styles.topRow}>
        {/* User Info (Aligned to Right in RTL) */}
        <View style={styles.infoCol}>
          <Text style={[styles.nameText, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {profile.fullName}
          </Text>

          <Text style={[styles.benefitText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
            {profile.benefitNumber}
          </Text>

          <View style={styles.statusWrap}>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: isDark ? 'rgba(34, 197, 94, 0.14)' : '#DCFCE7',
                  borderColor: isDark ? 'rgba(34, 197, 94, 0.35)' : '#86EFAC',
                },
              ]}
            >
              <View style={styles.greenDot} />
              <Text
                style={[
                  styles.statusText,
                  { color: isDark ? '#4ADE80' : '#166534' },
                ]}
              >
                {profile.coverageStatusLabel}
              </Text>
            </View>
          </View>
        </View>

        {/* Circular Avatar Medallion with Initial */}
        <View
          style={[
            styles.avatarBadge,
            {
              backgroundColor: isDark ? '#0A2E3D' : '#082531',
              borderColor: isDark ? '#26D0CE' : 'rgba(0, 131, 143, 0.2)',
            },
          ]}
        >
          <Text style={styles.avatarInitial}>
            {profile.fullName.charAt(0) || 'أ'}
          </Text>
        </View>
      </View>

      {/* Divider */}
      <View
        style={[
          styles.divider,
          {
            backgroundColor: isDark
              ? 'rgba(38, 208, 206, 0.15)'
              : 'rgba(0, 131, 143, 0.08)',
          },
        ]}
      />

      {/* Bottom Info Strip: Governorate & Family File */}
      <View
        style={[
          styles.bottomStrip,
          {
            backgroundColor: isDark ? 'rgba(2, 44, 59, 0.45)' : '#F8FAFC',
            borderColor: isDark ? 'rgba(38, 208, 206, 0.15)' : '#E2E8F0',
          },
        ]}
      >
        <View style={styles.stripItem}>
          <Text style={[styles.stripLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>
            المحافظة
          </Text>
          <View style={styles.stripValueRow}>
            <Ionicons
              name="location-outline"
              size={13}
              color={isDark ? '#26D0CE' : '#00838F'}
            />
            <Text style={[styles.stripValue, { color: isDark ? '#FFFFFF' : '#082531' }]}>
              {profile.governorate}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.verticalSep,
            {
              backgroundColor: isDark
                ? 'rgba(38, 208, 206, 0.2)'
                : 'rgba(148, 163, 184, 0.25)',
            },
          ]}
        />

        <View style={styles.stripItem}>
          <Text style={[styles.stripLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>
            الملف العائلي
          </Text>
          <View style={styles.stripValueRow}>
            <Ionicons
              name="folder-open-outline"
              size={13}
              color={isDark ? '#26D0CE' : '#00838F'}
            />
            <Text style={[styles.stripValue, { color: isDark ? '#FFFFFF' : '#082531' }]}>
              {profile.familyFileId}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
    gap: 14,
    shadowColor: '#002B36',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },
  infoCol: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 3,
  },
  nameText: {
    fontSize: 20,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  benefitText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    letterSpacing: 0.3,
  },
  statusWrap: {
    marginTop: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#16A34A',
  },
  statusText: {
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  avatarBadge: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00D1FF',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  avatarInitial: {
    color: '#FFFFFF',
    fontSize: 26,
    fontFamily: fonts.bold,
  },
  divider: {
    height: 1,
    marginVertical: -2,
  },
  bottomStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  stripItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  stripLabel: {
    fontSize: 11,
    fontFamily: fonts.medium,
  },
  stripValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  stripValue: {
    fontSize: 12.5,
    fontFamily: fonts.bold,
  },
  verticalSep: {
    width: 1,
    height: 24,
  },
});
