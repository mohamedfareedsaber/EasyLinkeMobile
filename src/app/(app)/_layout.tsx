import { StyleSheet, View, type ColorValue } from 'react-native';
import { Redirect, Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fonts, useThemeStore } from '@/core/theme';
import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';

/**
 * Signed-in shell: Modern floating tab bar with 4 essential medical tabs:
 * 1. الرئيسية (Home)
 * 2. وحدتي (Unit)
 * 3. طلباتي (Requests)
 * 4. حسابي (Account)
 */
export default function AppLayout() {
  const { t } = useTranslation();
  const sessionToken = useAuthSessionStore((state) => state.sessionToken);
  const isDark = useThemeStore((state) => state.isDark);
  const insets = useSafeAreaInsets();

  if (!sessionToken) {
    return <Redirect href="/(auth)/login" />;
  }

  const bottomInset = insets.bottom > 0 ? insets.bottom : 12;

  const activeColor = isDark ? '#26D0CE' : '#00838F';
  const inactiveColor = isDark ? '#64748B' : '#94A3B8';

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: bottomInset > 0 ? bottomInset + 4 : 14,
          height: 64,
          borderRadius: 24,
          backgroundColor: isDark ? '#072430' : '#FFFFFF',
          borderTopWidth: 0,
          borderWidth: 1,
          borderColor: isDark ? 'rgba(38, 208, 206, 0.18)' : 'rgba(0, 131, 143, 0.1)',
          elevation: 10,
          shadowColor: '#002B36',
          shadowOpacity: isDark ? 0.35 : 0.08,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 4 },
          paddingTop: 6,
          paddingBottom: 6,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontFamily: fonts.bold,
          marginTop: 1,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: t('tabs.home'),
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="home"
              color={color}
              focused={focused}
              isDark={isDark}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="unit"
        options={{
          title: t('tabs.unit'),
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="business"
              color={color}
              focused={focused}
              isDark={isDark}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="requests"
        options={{
          title: t('tabs.requests'),
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="document-text"
              color={color}
              focused={focused}
              isDark={isDark}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="dues"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: t('tabs.account'),
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="person"
              color={color}
              focused={focused}
              isDark={isDark}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

function TabIcon({
  name,
  color,
  focused,
  isDark,
}: {
  name: 'home' | 'business' | 'document-text' | 'person';
  color?: ColorValue;
  focused: boolean;
  isDark: boolean;
}) {
  const iconName = focused ? name : (`${name}-outline` as const);
  const iconColor = typeof color === 'string' ? color : (isDark ? '#26D0CE' : '#00838F');

  return (
    <View style={styles.tabIconWrapper}>
      <View
        style={[
          styles.tabIconBadge,
          focused && {
            backgroundColor: isDark ? 'rgba(38, 208, 206, 0.16)' : 'rgba(0, 131, 143, 0.09)',
          },
        ]}
      >
        <Ionicons name={iconName} size={22} color={iconColor} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabIconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 44,
    height: 30,
  },
  tabIconBadge: {
    width: 40,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
