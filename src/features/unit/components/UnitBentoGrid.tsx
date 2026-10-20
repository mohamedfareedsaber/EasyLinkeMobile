import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';
import type { HealthUnit } from '../entities/HealthUnit';

type UnitBentoGridProps = {
  unit: HealthUnit;
};

export function UnitBentoGrid({ unit }: UnitBentoGridProps) {
  const isDark = useThemeStore((state) => state.isDark);

  const handleCallPhone = () => {
    Linking.openURL(`tel:${unit.phone}`).catch(() => {});
  };

  const handleCallHotline = () => {
    Linking.openURL(`tel:${unit.hotline}`).catch(() => {});
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionHeading, { color: isDark ? '#FFFFFF' : '#082531' }]}>
        بيانات ومعلومات الوحدة
      </Text>

      <View style={styles.grid}>
        {/* Working Hours Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: isDark ? '#061E28' : '#FFFFFF',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.2)' : 'rgba(0, 131, 143, 0.1)',
            },
          ]}
        >
          <View style={styles.cardHeader}>
            <View
              style={[
                styles.iconBubble,
                {
                  backgroundColor: isDark ? 'rgba(38, 208, 206, 0.14)' : '#E0F7FA',
                },
              ]}
            >
              <Ionicons
                name="time"
                size={20}
                color={isDark ? '#26D0CE' : '#00838F'}
              />
            </View>
            <Text style={[styles.cardTitle, { color: isDark ? '#C5D8E2' : '#64748B' }]}>
              مواعيد العمل
            </Text>
          </View>

          <Text style={[styles.mainValue, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {unit.workingHoursText}
          </Text>

          <View
            style={[
              styles.subBadge,
              {
                backgroundColor: isDark ? 'rgba(34, 197, 94, 0.12)' : '#DCFCE7',
              },
            ]}
          >
            <View style={styles.greenPulse} />
            <Text style={styles.subBadgeText}>{unit.emergencyHoursText}</Text>
          </View>
        </View>

        {/* Contact Numbers Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: isDark ? '#061E28' : '#FFFFFF',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.2)' : 'rgba(0, 131, 143, 0.1)',
            },
          ]}
        >
          <View style={styles.cardHeader}>
            <View
              style={[
                styles.iconBubble,
                {
                  backgroundColor: isDark ? 'rgba(38, 208, 206, 0.14)' : '#E0F7FA',
                },
              ]}
            >
              <Ionicons
                name="call"
                size={20}
                color={isDark ? '#26D0CE' : '#00838F'}
              />
            </View>
            <Text style={[styles.cardTitle, { color: isDark ? '#C5D8E2' : '#64748B' }]}>
              أرقام التواصل
            </Text>
          </View>

          <View style={styles.callRow}>
            <Pressable
              style={[
                styles.phoneBtn,
                {
                  backgroundColor: isDark ? 'rgba(38, 208, 206, 0.12)' : '#F0FDFA',
                  borderColor: isDark ? 'rgba(38, 208, 206, 0.25)' : '#CCFBF1',
                },
              ]}
              onPress={handleCallPhone}
              accessibilityRole="button"
              accessibilityLabel={`اتصال بالهاتف الأرضي ${unit.phone}`}
            >
              <Ionicons name="call-outline" size={14} color={isDark ? '#26D0CE' : '#00838F'} />
              <Text style={[styles.phoneBtnText, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                {unit.phone}
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.phoneBtn,
                {
                  backgroundColor: isDark ? 'rgba(38, 208, 206, 0.12)' : '#F0FDFA',
                  borderColor: isDark ? 'rgba(38, 208, 206, 0.25)' : '#CCFBF1',
                },
              ]}
              onPress={handleCallHotline}
              accessibilityRole="button"
              accessibilityLabel={`اتصال بالخط الساخن ${unit.hotline}`}
            >
              <Ionicons name="headset-outline" size={14} color={isDark ? '#26D0CE' : '#00838F'} />
              <Text style={[styles.phoneBtnText, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                طوارئ {unit.hotline}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
    marginBottom: 16,
  },
  sectionHeading: {
    fontSize: 17,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  grid: {
    gap: 12,
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 10,
    shadowColor: '#002B36',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBubble: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 13,
    fontFamily: fonts.semiBold,
  },
  mainValue: {
    fontSize: 16,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  subBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  greenPulse: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#16A34A',
  },
  subBadgeText: {
    fontSize: 11.5,
    fontFamily: fonts.bold,
    color: '#166534',
  },
  callRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 2,
  },
  phoneBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  phoneBtnText: {
    fontSize: 13,
    fontFamily: fonts.bold,
  },
});
