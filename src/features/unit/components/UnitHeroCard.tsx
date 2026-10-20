import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';
import type { HealthUnit } from '../entities/HealthUnit';
import { UnitMapBanner } from './UnitMapBanner';

type UnitHeroCardProps = {
  unit: HealthUnit;
};

export function UnitHeroCard({ unit }: UnitHeroCardProps) {
  const isDark = useThemeStore((state) => state.isDark);

  const handleCall = () => {
    Linking.openURL(`tel:${unit.phone}`).catch(() => {});
  };

  const handleOpenMap = () => {
    const query = encodeURIComponent(`${unit.name} ${unit.address}`);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`).catch(() => {});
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
      {/* Top Map Graphic Banner */}
      <UnitMapBanner
        unitName={unit.name}
        distanceKm={unit.distanceKm}
        driveTimeMinutes={unit.driveTimeMinutes}
        address={unit.address}
      />

      {/* Card Body */}
      <View style={styles.body}>
        {/* Status Badge + Accreditation */}
        <View style={styles.headerRow}>
          <View style={styles.unitTypeTag}>
            <Text style={[styles.unitTypeText, { color: isDark ? '#26D0CE' : '#00838F' }]}>
              {unit.typeLabel}
            </Text>
          </View>

          <View style={styles.statusPill}>
            <View style={styles.liveGreenDot} />
            <Text style={styles.statusPillText}>فعّالة • مفتوح الآن</Text>
          </View>
        </View>

        {/* Unit Name */}
        <Text style={[styles.unitName, { color: isDark ? '#FFFFFF' : '#082531' }]}>
          {unit.name}
        </Text>

        {/* Address */}
        <View style={styles.addressRow}>
          <Ionicons
            name="location-outline"
            size={16}
            color={isDark ? '#26D0CE' : '#00838F'}
            style={styles.addressIcon}
          />
          <Text style={[styles.addressText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
            {unit.address}، {unit.district}، {unit.governorate}
          </Text>
        </View>

        {/* GAHAR Accreditation Badge */}
        <View
          style={[
            styles.accreditationBar,
            {
              backgroundColor: isDark ? 'rgba(38, 208, 206, 0.08)' : '#F0FDF4',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.2)' : '#BBF7D0',
            },
          ]}
        >
          <Ionicons
            name="shield-checkmark"
            size={15}
            color={isDark ? '#26D0CE' : '#16A34A'}
          />
          <Text
            style={[
              styles.accreditationText,
              { color: isDark ? '#26D0CE' : '#166534' },
            ]}
          >
            {unit.accreditationBadge}
          </Text>
        </View>

        {/* Operating Hours & Contact Info Strip */}
        <View
          style={[
            styles.hoursStrip,
            {
              backgroundColor: isDark ? 'rgba(2, 44, 59, 0.45)' : '#F8FAFC',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.15)' : '#E2E8F0',
            },
          ]}
        >
          <View style={styles.hoursItem}>
            <Ionicons name="time-outline" size={14} color={isDark ? '#26D0CE' : '#00838F'} />
            <Text style={[styles.hoursText, { color: isDark ? '#C5D8E2' : '#334155' }]}>
              {unit.workingHoursText}
            </Text>
          </View>
          <View
            style={[
              styles.hoursDivider,
              { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.2)' : '#CBD5E1' },
            ]}
          />
          <View style={styles.hoursItem}>
            <Ionicons name="call-outline" size={14} color={isDark ? '#26D0CE' : '#00838F'} />
            <Text style={[styles.hoursText, { color: isDark ? '#C5D8E2' : '#334155' }]}>
              {unit.phone}
            </Text>
          </View>
        </View>

        {/* Quick Action Buttons */}
        <View style={styles.actionsRow}>
          <Pressable
            style={[
              styles.primaryBtn,
              { backgroundColor: isDark ? '#26D0CE' : '#082531' },
            ]}
            onPress={handleCall}
            accessibilityRole="button"
            accessibilityLabel="الاتصال بالوحدة"
          >
            <Ionicons
              name="call"
              size={17}
              color={isDark ? '#051E28' : '#FFFFFF'}
            />
            <Text
              style={[
                styles.primaryBtnText,
                { color: isDark ? '#051E28' : '#FFFFFF' },
              ]}
            >
              الاتصال بالوحدة
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.secondaryBtn,
              {
                backgroundColor: isDark ? 'rgba(38, 208, 206, 0.12)' : '#E0F7FA',
                borderColor: isDark ? 'rgba(38, 208, 206, 0.3)' : '#B2EBF2',
              },
            ]}
            onPress={handleOpenMap}
            accessibilityRole="button"
            accessibilityLabel="عرض الخريطة"
          >
            <Ionicons
              name="map-outline"
              size={17}
              color={isDark ? '#26D0CE' : '#00838F'}
            />
            <Text
              style={[
                styles.secondaryBtnText,
                { color: isDark ? '#26D0CE' : '#00838F' },
              ]}
            >
              عرض الخريطة
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#002B36',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
    marginBottom: 16,
  },
  body: {
    padding: 18,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  unitTypeTag: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: 'rgba(0, 131, 143, 0.07)',
  },
  unitTypeText: {
    fontSize: 12,
    fontFamily: fonts.semiBold,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: '#DCFCE7',
  },
  liveGreenDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#16A34A',
  },
  statusPillText: {
    color: '#166534',
    fontSize: 11.5,
    fontFamily: fonts.bold,
  },
  unitName: {
    fontSize: 21,
    fontFamily: fonts.bold,
    textAlign: 'right',
    lineHeight: 29,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: -2,
  },
  addressIcon: {
    marginTop: 1,
  },
  addressText: {
    fontSize: 13,
    fontFamily: fonts.medium,
    flex: 1,
    textAlign: 'right',
  },
  accreditationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  accreditationText: {
    fontSize: 11.5,
    fontFamily: fonts.medium,
    flex: 1,
    textAlign: 'right',
    lineHeight: 17,
  },
  hoursStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    marginVertical: 2,
  },
  hoursItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hoursText: {
    fontSize: 11.5,
    fontFamily: fonts.medium,
  },
  hoursDivider: {
    width: 1,
    height: 14,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  primaryBtn: {
    flex: 1.3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 46,
    borderRadius: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  primaryBtnText: {
    fontSize: 13.5,
    fontFamily: fonts.bold,
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
  },
  secondaryBtnText: {
    fontSize: 13.5,
    fontFamily: fonts.bold,
  },
});
