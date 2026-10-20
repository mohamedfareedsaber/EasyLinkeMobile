import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';

export type AccountMenuItem = {
  id: string;
  title: string;
  subtitle: string;
  iconName: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  onPress: () => void;
};

type AccountMenuSectionProps = {
  title: string;
  items: AccountMenuItem[];
};

export function AccountMenuSection({ title, items }: AccountMenuSectionProps) {
  const isDark = useThemeStore((state) => state.isDark);

  return (
    <View style={styles.sectionWrap}>
      <Text style={[styles.sectionTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
        {title}
      </Text>

      <View
        style={[
          styles.groupCard,
          {
            backgroundColor: isDark ? '#061E28' : '#FFFFFF',
            borderColor: isDark ? 'rgba(38, 208, 206, 0.22)' : 'rgba(0, 131, 143, 0.1)',
          },
        ]}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <View key={item.id}>
              <Pressable
                style={({ pressed }) => [
                  styles.itemRow,
                  pressed && {
                    backgroundColor: isDark
                      ? 'rgba(38, 208, 206, 0.08)'
                      : 'rgba(0, 131, 143, 0.04)',
                  },
                ]}
                onPress={item.onPress}
                accessibilityRole="button"
                accessibilityLabel={item.title}
              >
                {/* Left Arrow Chevron */}
                <Ionicons
                  name="chevron-back"
                  size={16}
                  color={isDark ? '#64748B' : '#94A3B8'}
                />

                {/* Text Content (Right Aligned in RTL) */}
                <View style={styles.textContent}>
                  <Text
                    style={[
                      styles.itemTitle,
                      { color: isDark ? '#FFFFFF' : '#082531' },
                    ]}
                  >
                    {item.title}
                  </Text>
                  <Text
                    style={[
                      styles.itemSubtitle,
                      { color: isDark ? '#94A3B8' : '#64748B' },
                    ]}
                  >
                    {item.subtitle}
                  </Text>
                </View>

                {/* Icon Medallion on Right */}
                <View
                  style={[
                    styles.iconCircle,
                    {
                      backgroundColor: isDark
                        ? 'rgba(38, 208, 206, 0.12)'
                        : '#E0F7FA',
                    },
                  ]}
                >
                  <Ionicons
                    name={item.iconName}
                    size={20}
                    color={item.iconColor ?? (isDark ? '#26D0CE' : '#00838F')}
                  />
                </View>
              </Pressable>

              {!isLast && (
                <View
                  style={[
                    styles.divider,
                    {
                      backgroundColor: isDark
                        ? 'rgba(38, 208, 206, 0.1)'
                        : '#F1F5F9',
                    },
                  ]}
                />
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrap: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontFamily: fonts.bold,
    textAlign: 'right',
    paddingHorizontal: 4,
  },
  groupCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#002B36',
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContent: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 2,
  },
  itemTitle: {
    fontSize: 14,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  itemSubtitle: {
    fontSize: 11.5,
    fontFamily: fonts.regular,
    textAlign: 'right',
  },
  divider: {
    height: 1,
    marginHorizontal: 16,
  },
});
