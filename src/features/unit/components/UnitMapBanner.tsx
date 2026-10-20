import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';

type UnitMapBannerProps = {
  unitName: string;
  distanceKm: number;
  driveTimeMinutes: number;
  address: string;
};

export function UnitMapBanner({
  unitName,
  distanceKm,
  driveTimeMinutes,
  address,
}: UnitMapBannerProps) {
  const isDark = useThemeStore((state) => state.isDark);

  const handleOpenMap = () => {
    const query = encodeURIComponent(`${unitName} ${address}`);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`).catch(() => {});
  };

  return (
    <Pressable
      style={[
        styles.mapContainer,
        {
          backgroundColor: isDark ? '#082531' : '#E8F4F8',
          borderColor: isDark ? 'rgba(38, 208, 206, 0.2)' : 'rgba(0, 131, 143, 0.12)',
        },
      ]}
      onPress={handleOpenMap}
      accessibilityRole="button"
      accessibilityLabel="فتح الموقع على الخريطة"
    >
      {/* Stylized Grid Roads Pattern */}
      <View style={styles.gridOverlay}>
        <View style={[styles.gridRoadH, { top: 32, opacity: isDark ? 0.08 : 0.4 }]} />
        <View style={[styles.gridRoadH, { top: 76, opacity: isDark ? 0.12 : 0.6 }]} />
        <View style={[styles.gridRoadH, { top: 120, opacity: isDark ? 0.08 : 0.4 }]} />

        <View style={[styles.gridRoadV, { left: 45, opacity: isDark ? 0.08 : 0.4 }]} />
        <View style={[styles.gridRoadV, { left: 130, opacity: isDark ? 0.12 : 0.6 }]} />
        <View style={[styles.gridRoadV, { right: 80, opacity: isDark ? 0.08 : 0.4 }]} />
        <View style={[styles.gridRoadV, { right: 180, opacity: isDark ? 0.1 : 0.5 }]} />

        {/* Diagonal Arterial Avenue */}
        <View
          style={[
            styles.diagonalAvenue,
            { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.1)' : 'rgba(0, 131, 143, 0.15)' },
          ]}
        />
      </View>

      {/* Floating Distance Chip */}
      <View
        style={[
          styles.distanceChip,
          {
            backgroundColor: isDark ? 'rgba(5, 30, 40, 0.88)' : '#FFFFFF',
            borderColor: isDark ? 'rgba(38, 208, 206, 0.3)' : '#D7E0E6',
          },
        ]}
      >
        <Ionicons name="car-outline" size={14} color={isDark ? '#26D0CE' : '#00838F'} />
        <Text style={[styles.distanceText, { color: isDark ? '#FFFFFF' : '#082E3D' }]}>
          {distanceKm} كم • {driveTimeMinutes} دقائق
        </Text>
      </View>

      {/* Central Medical Location Pin with Glowing Rings */}
      <View style={styles.pinWrapper}>
        <View
          style={[
            styles.outerPulseRing,
            { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.15)' : 'rgba(0, 131, 143, 0.16)' },
          ]}
        />
        <View
          style={[
            styles.innerPulseRing,
            { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.28)' : 'rgba(0, 131, 143, 0.28)' },
          ]}
        />
        <View style={[styles.pinBadge, { backgroundColor: isDark ? '#26D0CE' : '#00838F' }]}>
          <Ionicons name="location" size={20} color="#FFFFFF" />
        </View>
      </View>

      {/* Interactive Map Label Prompt */}
      <View
        style={[
          styles.mapPromptBadge,
          {
            backgroundColor: isDark ? 'rgba(5, 30, 40, 0.85)' : 'rgba(255, 255, 255, 0.92)',
          },
        ]}
      >
        <Ionicons name="navigate-circle" size={15} color={isDark ? '#26D0CE' : '#00838F'} />
        <Text style={[styles.mapPromptText, { color: isDark ? '#26D0CE' : '#00838F' }]}>
          اضغط لفتح الخريطة والتوجيه
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  mapContainer: {
    height: 160,
    width: '100%',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderBottomWidth: 0,
  },
  gridOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridRoadH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 9,
    backgroundColor: '#FFFFFF',
  },
  gridRoadV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 9,
    backgroundColor: '#FFFFFF',
  },
  diagonalAvenue: {
    position: 'absolute',
    top: -20,
    left: 40,
    width: 22,
    height: 220,
    transform: [{ rotate: '42deg' }],
  },
  distanceChip: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  distanceText: {
    fontSize: 12,
    fontFamily: fonts.bold,
  },
  pinWrapper: {
    width: 70,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  outerPulseRing: {
    position: 'absolute',
    width: 66,
    height: 66,
    borderRadius: 33,
  },
  innerPulseRing: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  pinBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#00838F',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  mapPromptBadge: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
  },
  mapPromptText: {
    fontSize: 11,
    fontFamily: fonts.bold,
  },
});
