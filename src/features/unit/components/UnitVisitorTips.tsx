import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';

type UnitVisitorTipsProps = {
  tips: string[];
};

export function UnitVisitorTips({ tips }: UnitVisitorTipsProps) {
  const isDark = useThemeStore((state) => state.isDark);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDark ? '#061E28' : '#F8FAFC',
          borderColor: isDark ? 'rgba(38, 208, 206, 0.2)' : '#E2E8F0',
        },
      ]}
    >
      <View style={styles.header}>
        <Ionicons
          name="information-circle"
          size={18}
          color={isDark ? '#26D0CE' : '#00838F'}
        />
        <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}>
          إرشادات زيارة الوحدة
        </Text>
      </View>

      <View style={styles.list}>
        {tips.map((tip, index) => (
          <View key={index} style={styles.tipRow}>
            <View
              style={[
                styles.dot,
                { backgroundColor: isDark ? '#26D0CE' : '#00838F' },
              ]}
            />
            <Text style={[styles.tipText, { color: isDark ? '#C5D8E2' : '#475569' }]}>
              {tip}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 12,
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 14.5,
    fontFamily: fonts.bold,
  },
  list: {
    gap: 8,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 7,
  },
  tipText: {
    flex: 1,
    fontSize: 12.5,
    fontFamily: fonts.medium,
    lineHeight: 19,
    textAlign: 'right',
  },
});
