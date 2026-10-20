import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';
import type { HealthUnit } from '../entities/HealthUnit';

type UnitServicesGridProps = {
  services: HealthUnit['services'];
};

export function UnitServicesGrid({ services }: UnitServicesGridProps) {
  const isDark = useThemeStore((state) => state.isDark);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.countBadge}>
          <Text style={[styles.countText, { color: isDark ? '#26D0CE' : '#00838F' }]}>
            {services.length} عيادات وخدمات
          </Text>
        </View>
        <Text style={[styles.sectionHeading, { color: isDark ? '#FFFFFF' : '#082531' }]}>
          الخدمات والعيادات المتاحة
        </Text>
      </View>

      <View style={styles.grid}>
        {services.map((service) => (
          <View
            key={service.id}
            style={[
              styles.serviceChip,
              {
                backgroundColor: isDark ? '#061E28' : '#FFFFFF',
                borderColor: isDark ? 'rgba(38, 208, 206, 0.2)' : 'rgba(0, 131, 143, 0.1)',
              },
            ]}
          >
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor: isDark ? 'rgba(38, 208, 206, 0.12)' : '#E0F7FA',
                },
              ]}
            >
              <Ionicons
                name={service.icon}
                size={18}
                color={isDark ? '#26D0CE' : '#00838F'}
              />
            </View>

            <Text
              style={[styles.serviceName, { color: isDark ? '#FFFFFF' : '#082531' }]}
              numberOfLines={2}
            >
              {service.name}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionHeading: {
    fontSize: 17,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  countBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 131, 143, 0.08)',
  },
  countText: {
    fontSize: 11,
    fontFamily: fonts.semiBold,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    width: '100%',
  },
  serviceChip: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#002B36',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceName: {
    flex: 1,
    fontSize: 12.5,
    fontFamily: fonts.bold,
    textAlign: 'right',
    lineHeight: 18,
  },
});
