import { Image, StyleSheet, View, type ImageStyle, type StyleProp, type ViewStyle } from 'react-native';

/**
 * BrandLogo — Minimalist Luxury Circular Emblem Badge
 * Inspired by modern healthcare apps (SwiftCare+ pattern):
 * - Circular white medallion containing the iconic EasyLink "EL" digital healthcare mark.
 * - Soft cyan/dark ambient glow and elevation.
 */
type BrandLogoProps = {
  /** Visual variant: splash screen (larger), login hero (medium), or compact */
  variant?: 'splash' | 'login' | 'compact';
  /** Explicit diameter size override */
  size?: number;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ImageStyle>;
};

export function BrandLogo({ variant = 'login', size, containerStyle, style }: BrandLogoProps) {
  const badgeSize = size ?? (variant === 'splash' ? 104 : variant === 'login' ? 84 : 56);

  return (
    <View
      style={[
        styles.badgeContainer,
        {
          width: badgeSize,
          height: badgeSize,
          borderRadius: badgeSize / 2,
        },
        containerStyle,
      ]}
    >
      <Image
        source={require('../../../assets/branding/easylink-badge-circle.png')}
        style={[
          styles.badgeImage,
          {
            width: badgeSize,
            height: badgeSize,
            borderRadius: badgeSize / 2,
          },
          style,
        ]}
        resizeMode="contain"
        accessibilityLabel="EasyLink"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  badgeContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#00D1FF',
    shadowOpacity: 0.28,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    elevation: 8,
  },
  badgeImage: {
    alignSelf: 'center',
  },
});

