import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, spacing, useThemeStore } from '@/core/theme';

type SyncStatusBarProps = {
  title: string;
  detail: string;
};

/** Offline-ready hint bar at the bottom of Home content. */
export function SyncStatusBar({ title, detail }: SyncStatusBarProps) {
  const { colors, isDark } = useThemeStore();

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: isDark ? colors.surface : '#FFFFFF',
          borderColor: isDark ? colors.border : '#EDF2F7',
        },
      ]}
    >
      <View style={styles.ok}>
        <Ionicons name="checkmark" size={14} color="#FFFFFF" />
      </View>
      <View style={styles.texts}>
        <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}>
          {title}
        </Text>
        <Text style={[styles.detail, { color: isDark ? colors.textMuted : '#64748B' }]}>
          {detail}
        </Text>
      </View>
      <View
        style={[
          styles.sync,
          { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.16)' : '#E0F7FA' },
        ]}
      >
        <Ionicons name="sync-outline" size={16} color="#00838F" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
    padding: spacing.md,
    marginTop: spacing.xs,
    shadowColor: '#0A2A3A',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  ok: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 13,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  detail: {
    fontSize: 11,
    fontFamily: fonts.regular,
    textAlign: 'right',
    lineHeight: 16,
  },
  sync: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
