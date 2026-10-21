import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useNotificationsStore } from '@/core/notifications/notificationsStore';
import { fonts, radii, spacing, useThemeStore } from '@/core/theme';

type NotificationsModalProps = {
  visible: boolean;
  onClose: () => void;
};

type NotifFilter = 'all' | 'unread' | 'appointment' | 'request';

export function NotificationsModal({ visible, onClose }: NotificationsModalProps) {
  const { colors, isDark } = useThemeStore();
  const {
    notifications,
    unreadCount,
    isLoading,
    fetchNotifications,
    pollSince,
    markAsRead,
    markAllAsRead,
    clearAll,
  } = useNotificationsStore();
  const [filter, setFilter] = useState<NotifFilter>('all');

  useEffect(() => {
    if (visible) {
      if (notifications.length === 0) {
        void fetchNotifications();
      } else {
        void pollSince();
      }
    }
  }, [visible, notifications.length, fetchNotifications, pollSince]);

  const filtered = useMemo(() => {
    return notifications.filter((n) => {
      if (filter === 'unread') return !n.read;
      if (filter === 'appointment') return n.type === 'appointment';
      if (filter === 'request') return n.type === 'request' || n.type === 'referral';
      return true;
    });
  }, [notifications, filter]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={styles.backdropTouch} onPress={onClose} />

        <View
          style={[
            styles.sheetContainer,
            {
              backgroundColor: isDark ? '#061E28' : '#FFFFFF',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.3)' : 'rgba(0, 131, 143, 0.15)',
            },
          ]}
        >
          {/* Top Handle */}
          <View style={styles.sheetHandleWrap}>
            <View
              style={[
                styles.sheetHandle,
                { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.15)' : '#CBD5E1' },
              ]}
            />
          </View>

          {/* Close Button Top Left */}
          <Pressable
            style={[
              styles.closeBtn,
              { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.08)' : '#F1F5F9' },
            ]}
            onPress={onClose}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="إغلاق"
          >
            <Ionicons
              name="close"
              size={18}
              color={isDark ? '#94A3B8' : '#475569'}
            />
          </Pressable>

          {/* Centered Header */}
          <View style={styles.headerBarCentered}>
            <View style={styles.headerTitleRow}>
              <Text style={[styles.headerTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                الإشعارات والتنبيهات الطبية
              </Text>
              {unreadCount > 0 && (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadBadgeText}>{unreadCount} جديد</Text>
                </View>
              )}
            </View>
            <Text style={[styles.headerSub, { color: isDark ? '#26D0CE' : '#00838F' }]}>
              تحديثات فورية للمواعيد والموافقات والخدمات
            </Text>
          </View>

          {/* Filter Bar & Quick Actions */}
          <View style={styles.filterBar}>
            <View style={styles.filterPills}>
              {(
                [
                  { id: 'all', label: 'الكل' },
                  { id: 'unread', label: 'غير المقروءة' },
                  { id: 'appointment', label: 'المواعيد' },
                  { id: 'request', label: 'الطلبات' },
                ] as { id: NotifFilter; label: string }[]
              ).map((tab) => {
                const isSelected = filter === tab.id;
                return (
                  <Pressable
                    key={tab.id}
                    style={[
                      styles.filterTab,
                      {
                        backgroundColor: isSelected
                          ? isDark
                            ? '#26D0CE'
                            : '#00838F'
                          : isDark
                            ? 'rgba(255, 255, 255, 0.04)'
                            : '#F8FAFC',
                        borderColor: isSelected
                          ? isDark
                            ? '#26D0CE'
                            : '#00838F'
                          : isDark
                            ? 'rgba(255, 255, 255, 0.08)'
                            : '#E2E8F0',
                      },
                    ]}
                    onPress={() => setFilter(tab.id)}
                  >
                    <Text
                      style={[
                        styles.filterTabText,
                        {
                          color: isSelected ? '#FFFFFF' : isDark ? '#CBD5E1' : '#475569',
                          fontFamily: isSelected ? fonts.bold : fonts.medium,
                        },
                      ]}
                    >
                      {tab.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {unreadCount > 0 && (
              <Pressable onPress={markAllAsRead} hitSlop={6} style={styles.readAllBtn}>
                <Text style={[styles.readAllText, { color: isDark ? '#26D0CE' : '#00838F' }]}>
                  تحديد كمقروء
                </Text>
              </Pressable>
            )}
          </View>

          {/* Notifications Scroll List */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollBody}
          >
            {isLoading && filtered.length === 0 ? (
              <ActivityIndicator
                size="large"
                color={isDark ? '#26D0CE' : '#00838F'}
                style={{ marginTop: 40 }}
              />
            ) : filtered.length > 0 ? (
              filtered.map((item) => {
                const getIconInfo = () => {
                  switch (item.type) {
                    case 'appointment':
                      return { name: 'calendar-outline' as const, color: '#00838F', bg: '#E0F7FA' };
                    case 'request':
                      return { name: 'document-text-outline' as const, color: '#2563EB', bg: '#EFF6FF' };
                    case 'referral':
                      return { name: 'shield-checkmark-outline' as const, color: '#059669', bg: '#ECFDF5' };
                    default:
                      return { name: 'notifications-outline' as const, color: '#D97706', bg: '#FFFBEB' };
                  }
                };
                const iconInfo = getIconInfo();

                return (
                  <Pressable
                    key={item.id}
                    style={[
                      styles.notifCard,
                      {
                        backgroundColor: isDark
                          ? item.read
                            ? 'rgba(255, 255, 255, 0.02)'
                            : 'rgba(38, 208, 206, 0.08)'
                          : item.read
                            ? '#FFFFFF'
                            : '#F0FDFA',
                        borderColor: isDark
                          ? item.read
                            ? 'rgba(255, 255, 255, 0.06)'
                            : 'rgba(38, 208, 206, 0.25)'
                          : item.read
                            ? '#E2E8F0'
                            : '#99F6E4',
                      },
                    ]}
                    onPress={() => markAsRead(item.id)}
                  >
                    <View style={styles.cardHeader}>
                      <View style={styles.iconAndTitle}>
                        <View
                          style={[
                            styles.notifIconWrap,
                            {
                              backgroundColor: isDark ? `${iconInfo.color}25` : iconInfo.bg,
                            },
                          ]}
                        >
                          <Ionicons
                            name={iconInfo.name}
                            size={18}
                            color={isDark ? '#26D0CE' : iconInfo.color}
                          />
                        </View>
                        <View style={styles.titleCol}>
                          <Text
                            style={[
                              styles.notifTitle,
                              { color: isDark ? '#FFFFFF' : '#082531' },
                            ]}
                          >
                            {item.title}
                          </Text>
                          <Text style={styles.timestamp}>{item.timestamp}</Text>
                        </View>
                      </View>

                      {!item.read && <View style={styles.unreadDot} />}
                    </View>

                    <Text
                      style={[
                        styles.notifMessage,
                        { color: isDark ? colors.textMuted : '#475569' },
                      ]}
                    >
                      {item.message}
                    </Text>
                  </Pressable>
                );
              })
            ) : (
              <View style={styles.emptyWrap}>
                <Ionicons
                  name="notifications-off-outline"
                  size={36}
                  color={isDark ? '#64748B' : '#94A3B8'}
                />
                <Text style={[styles.emptyTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                  لا توجد إشعارات حالياً
                </Text>
                <Text style={[styles.emptySub, { color: isDark ? '#64748B' : '#94A3B8' }]}>
                  ستصلك هنا كافة التحديثات الخاصة بالمواعيد والموافقات والطلبات
                </Text>
              </View>
            )}

            {notifications.length > 0 && (
              <Pressable
                style={[
                  styles.clearBtn,
                  { borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : '#E2E8F0' },
                ]}
                onPress={clearAll}
              >
                <Ionicons
                  name="trash-outline"
                  size={14}
                  color={isDark ? '#94A3B8' : '#64748B'}
                />
                <Text style={[styles.clearBtnText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                  مسح جميع الإشعارات
                </Text>
              </Pressable>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  backdropTouch: {
    flex: 1,
  },
  sheetContainer: {
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderWidth: 1,
    borderBottomWidth: 0,
    maxHeight: '88%',
    paddingBottom: 22,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 20,
  },
  sheetHandleWrap: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  closeBtn: {
    position: 'absolute',
    left: 16,
    top: 12,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  headerBarCentered: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: 4,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    gap: 2,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: fonts.bold,
  },
  unreadBadge: {
    backgroundColor: '#00838F',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: radii.pill,
  },
  unreadBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontFamily: fonts.bold,
  },
  headerSub: {
    fontSize: 11,
    fontFamily: fonts.medium,
  },
  filterBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  filterPills: {
    flexDirection: 'row',
    gap: 6,
  },
  filterTab: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  filterTabText: {
    fontSize: 11,
  },
  readAllBtn: {
    paddingHorizontal: 4,
  },
  readAllText: {
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  scrollBody: {
    paddingHorizontal: spacing.md,
    gap: 10,
    paddingBottom: 16,
  },
  notifCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    gap: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconAndTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  notifIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleCol: {
    flex: 1,
    gap: 1,
  },
  notifTitle: {
    fontSize: 13,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  timestamp: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: '#94A3B8',
    textAlign: 'right',
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#26D0CE',
  },
  notifMessage: {
    fontSize: 11.5,
    fontFamily: fonts.regular,
    lineHeight: 17,
    textAlign: 'right',
    paddingRight: 44,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 14,
    fontFamily: fonts.bold,
  },
  emptySub: {
    fontSize: 11.5,
    fontFamily: fonts.regular,
    textAlign: 'center',
    maxWidth: 240,
    lineHeight: 16,
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 8,
  },
  clearBtnText: {
    fontSize: 11.5,
    fontFamily: fonts.medium,
  },
});
