import { StyleSheet, Text, View } from 'react-native';

import { colors, radii } from '@/core/theme';

/**
 * Compact EL mark for the digital insurance card (not the full wordmark).
 * Matches brand: E navy + L teal — launcher icon uses the circular EL medallion.
 */
export function BrandMark() {
  return (
    <View style={styles.wrap} accessibilityLabel="EasyLink">
      <Text style={styles.e}>E</Text>
      <Text style={styles.l}>L</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: 40,
    height: 40,
    borderRadius: radii.sm,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  e: {
    color: colors.primaryDark,
    fontWeight: '800',
    fontSize: 16,
  },
  l: {
    color: colors.accent,
    fontWeight: '800',
    fontSize: 16,
  },
});
