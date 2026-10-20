import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { fonts, radii, spacing } from '@/core/theme';
import type { BeneficiaryProfile } from '@/domain/repositories/BeneficiaryRepository';
import { BrandLogo } from '@/shared/ui/BrandLogo';

type DigitalInsuranceCardProps = {
  beneficiary: BeneficiaryProfile;
  cardLabel: string;
  coverageActiveLabel: string;
  insuranceNumberLabel: string;
  nationalIdLabel: string;
  familyFileLabel: string;
  governorateLabel: string;
};

/**
 * Hero digital insurance card matching 1:1 reference mockup:
 * - Top-left circular BrandLogo emblem badge.
 * - Top-right "بطاقة تأمين صحي رقمية" badge with active green indicator.
 * - Full name with Cairo ExtraBold typography.
 * - "التغطية فعّالة" status pill.
 * - Two rounded glassmorphism boxes (Box 1: Insurance + National ID, Box 2: Family file + Governorate).
 */
export function DigitalInsuranceCard({
  beneficiary,
  cardLabel,
  coverageActiveLabel,
  insuranceNumberLabel,
  nationalIdLabel,
  familyFileLabel,
  governorateLabel,
}: DigitalInsuranceCardProps) {
  const isActive = beneficiary.coverageStatus === 'active';

  return (
    <LinearGradient
      colors={['#05232F', '#093B4C', '#0E5568']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      {/* Background Decorative Rings (Matching reference mockup top-left aura) */}
      <View pointerEvents="none" style={styles.cardRipples}>
        <View style={[styles.ring, styles.ring1]} />
        <View style={[styles.ring, styles.ring2]} />
        <View style={[styles.ring, styles.ring3]} />
      </View>

      {/* Top Header Row: Badge on Right, Logo on Left in RTL */}
      <View style={styles.topRow}>
        <View style={styles.cardTypeBadge}>
          <Ionicons name="shield-checkmark" size={14} color="#34D399" />
          <Text style={styles.cardTypeText}>{cardLabel}</Text>
        </View>
        <BrandLogo variant="compact" size={42} />
      </View>

      {/* Beneficiary Name */}
      <Text style={styles.name}>{beneficiary.fullName}</Text>

      {/* Coverage Status Badge */}
      {isActive ? (
        <View style={styles.coverageBadge}>
          <Text style={styles.coverageText}>{coverageActiveLabel}</Text>
          <Ionicons name="checkmark-circle" size={14} color="#6CFFB0" />
        </View>
      ) : null}

      {/* Two Rounded Glass Identity Boxes */}
      <View style={styles.glassContainer}>
        {/* Box 1: Insurance Number (Right) & National ID (Left) */}
        <View style={styles.glassRow}>
          <View style={styles.cellRight}>
            <Text style={styles.cellLabelRight}>{insuranceNumberLabel}</Text>
            <Text style={styles.cellValueRight}>{beneficiary.benefitNumber}</Text>
          </View>
          <View style={styles.cellLeft}>
            <Text style={styles.cellLabelLeft}>{nationalIdLabel}</Text>
            <Text style={styles.cellValueLeft}>{beneficiary.nationalId}</Text>
          </View>
        </View>

        {/* Box 2: Family File (Right) & Governorate (Left) */}
        <View style={styles.glassRow}>
          <View style={styles.cellRight}>
            <Text style={styles.cellLabelRight}>{familyFileLabel}</Text>
            <Text style={styles.cellValueRight}>{beneficiary.familyFileId}</Text>
          </View>
          <View style={styles.cellLeft}>
            <Text style={styles.cellLabelLeft}>{governorateLabel}</Text>
            <Text style={styles.cellValueLeft}>{beneficiary.governorate}</Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: spacing.md,
    gap: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
    position: 'relative',
  },
  cardRipples: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 260,
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  ring1: {
    width: 130,
    height: 130,
  },
  ring2: {
    width: 190,
    height: 190,
  },
  ring3: {
    width: 250,
    height: 250,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radii.pill,
  },

  cardTypeText: {
    color: '#E0F2FE',
    fontSize: 11.5,
    fontFamily: fonts.semiBold,
  },
  name: {
    marginTop: 4,
    color: '#FFFFFF',
    fontSize: 23,
    fontFamily: fonts.extraBold,
    textAlign: 'right',
    letterSpacing: 0.2,
  },
  coverageBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(5, 150, 105, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.35)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
    marginBottom: 4,
  },
  coverageText: {
    color: '#A7F3D0',
    fontSize: 11.5,
    fontFamily: fonts.bold,
  },
  glassContainer: {
    marginTop: 4,
    gap: 8,
  },
  glassRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 24, 34, 0.45)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  cellRight: {
    flex: 1,
    alignItems: 'flex-start',
  },
  cellLeft: {
    flex: 1,
    alignItems: 'flex-end',
  },
  cellLabelRight: {
    color: 'rgba(180, 220, 230, 0.75)',
    fontSize: 11,
    fontFamily: fonts.medium,
    marginBottom: 2,
    textAlign: 'right',
  },
  cellValueRight: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  cellLabelLeft: {
    color: 'rgba(180, 220, 230, 0.75)',
    fontSize: 11,
    fontFamily: fonts.medium,
    marginBottom: 2,
    textAlign: 'left',
  },
  cellValueLeft: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: fonts.bold,
    textAlign: 'left',
  },
});
