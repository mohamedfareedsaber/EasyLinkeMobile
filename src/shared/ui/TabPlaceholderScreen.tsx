import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { colors, spacing, typography } from '@/core/theme';

type TabPlaceholderScreenProps = {
  title: string;
};

/** Temporary body for tabs not built in this slice (Unit / Requests / Account). */
export function TabPlaceholderScreen({ title }: TabPlaceholderScreenProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.root}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{t('appShell.placeholderComingSoon')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.sm,
  },
  title: {
    color: colors.primary,
    fontSize: typography.title,
    fontWeight: '700',
    writingDirection: 'rtl',
  },
  body: {
    color: colors.textMuted,
    fontSize: typography.subtitle,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
});
