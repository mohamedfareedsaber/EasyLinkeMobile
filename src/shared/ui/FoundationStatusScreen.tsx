import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { env } from '@/core/config/env';
import { colors, radii, spacing, typography } from '@/core/theme';
import { mockRepositories } from '@/data/mock';

/**
 * Temporary Foundation smoke screen — proves theme, i18n, RTL, and mock wiring.
 * Not a product screen; will be replaced when Auth/Home slices land.
 */
export function FoundationStatusScreen() {
  const { t } = useTranslation();
  const [beneficiaryName, setBeneficiaryName] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    void mockRepositories.beneficiary.getCurrentBeneficiary().then((profile) => {
      if (isMounted) {
        setBeneficiaryName(profile.fullName);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <View style={styles.root}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{t('foundation.demoBadge')}</Text>
      </View>

      <Text style={styles.title}>{t('foundation.title')}</Text>
      <Text style={styles.subtitle}>{t('foundation.subtitle')}</Text>
      <Text style={styles.body}>{t('foundation.body')}</Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Mock beneficiary</Text>
        <Text style={styles.cardValue}>{beneficiaryName ?? '…'}</Text>
        <Text style={styles.cardMeta}>
          {env.appName} · isDemoMode={String(env.isDemoMode)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    justifyContent: 'center',
    gap: spacing.md,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accentSoft,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
  },
  badgeText: {
    color: colors.accent,
    fontSize: typography.caption,
    fontWeight: '600',
  },
  title: {
    color: colors.primary,
    fontSize: typography.title,
    fontWeight: '700',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  subtitle: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '600',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  body: {
    color: colors.textMuted,
    fontSize: typography.subtitle,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  card: {
    marginTop: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  cardLabel: {
    color: colors.textMuted,
    fontSize: typography.caption,
    textAlign: 'right',
  },
  cardValue: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '700',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  cardMeta: {
    color: colors.textMuted,
    fontSize: typography.caption,
    textAlign: 'right',
  },
});
