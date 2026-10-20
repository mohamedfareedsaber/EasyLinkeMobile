import {
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';

type SupportContactModalProps = {
  visible: boolean;
  onClose: () => void;
  hotline: string;
  whatsApp: string;
};

export function SupportContactModal({
  visible,
  onClose,
  hotline,
  whatsApp,
}: SupportContactModalProps) {
  const isDark = useThemeStore((state) => state.isDark);

  const handleCallHotline = () => {
    Linking.openURL(`tel:${hotline}`).catch(() => {});
  };

  const handleCallWhatsApp = () => {
    Linking.openURL(`https://wa.me/20${whatsApp.replace(/^0/, '')}`).catch(() => {});
  };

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
              borderColor: isDark ? 'rgba(38, 208, 206, 0.35)' : 'rgba(0, 131, 143, 0.18)',
            },
          ]}
        >
          {/* Top Close */}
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
              size={20}
              color={isDark ? '#94A3B8' : '#475569'}
            />
          </Pressable>

          {/* Header */}
          <View style={styles.headerWrap}>
            <View
              style={[
                styles.iconMedallion,
                {
                  backgroundColor: isDark ? 'rgba(38, 208, 206, 0.15)' : '#E0F7FA',
                  borderColor: isDark ? 'rgba(38, 208, 206, 0.35)' : '#B2EBF2',
                },
              ]}
            >
              <Ionicons
                name="headset"
                size={30}
                color={isDark ? '#26D0CE' : '#00838F'}
              />
            </View>

            <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}>
              الدعم وخدمة المواطنين
            </Text>
            <Text style={[styles.subtitle, { color: isDark ? '#26D0CE' : '#00838F' }]}>
              الهيئة العامة للتأمين الصحي الشامل
            </Text>
          </View>

          {/* Contact Action Cards */}
          <View style={styles.contactsList}>
            {/* 1. Official Hotline */}
            <Pressable
              style={[
                styles.contactCard,
                {
                  backgroundColor: isDark ? 'rgba(2, 44, 59, 0.6)' : '#F8FAFC',
                  borderColor: isDark ? 'rgba(38, 208, 206, 0.25)' : '#E2E8F0',
                },
              ]}
              onPress={handleCallHotline}
              accessibilityRole="button"
              accessibilityLabel={`الاتصال بالخط الساخن ${hotline}`}
            >
              <View
                style={[
                  styles.arrowBtn,
                  { backgroundColor: isDark ? '#26D0CE' : '#00838F' },
                ]}
              >
                <Ionicons name="call" size={16} color="#FFFFFF" />
              </View>

              <View style={styles.contactInfo}>
                <Text style={[styles.contactName, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                  الخط الساخن الموحد ({hotline})
                </Text>
                <Text style={[styles.contactDesc, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                  متاح على مدار 24 ساعة للرد على الاستفسارات وتلقي البلاغات
                </Text>
              </View>
            </Pressable>

            {/* 2. WhatsApp Support Line */}
            <Pressable
              style={[
                styles.contactCard,
                {
                  backgroundColor: isDark ? 'rgba(2, 44, 59, 0.6)' : '#F8FAFC',
                  borderColor: isDark ? 'rgba(38, 208, 206, 0.25)' : '#E2E8F0',
                },
              ]}
              onPress={handleCallWhatsApp}
              accessibilityRole="button"
              accessibilityLabel="المحادثة عبر واتساب"
            >
              <View
                style={[
                  styles.arrowBtn,
                  { backgroundColor: '#25D366' },
                ]}
              >
                <Ionicons name="logo-whatsapp" size={16} color="#FFFFFF" />
              </View>

              <View style={styles.contactInfo}>
                <Text style={[styles.contactName, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                  خدمة المحادثة الفورية (واتساب)
                </Text>
                <Text style={[styles.contactDesc, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                  خدمة الرد السريع عبر المساعد الذكي وفريق الدعم
                </Text>
              </View>
            </Pressable>
          </View>

          {/* Close Button */}
          <Pressable
            style={[
              styles.doneBtn,
              {
                borderColor: isDark ? 'rgba(148, 163, 184, 0.3)' : '#CBD5E1',
              },
            ]}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="إغلاق"
          >
            <Text style={[styles.doneBtnText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
              إغلاق
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(5, 18, 25, 0.72)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  backdropTouch: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheetContainer: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 24,
    borderWidth: 1.5,
    padding: 22,
    position: 'relative',
    shadowColor: '#002B36',
    shadowOpacity: 0.25,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },
  closeBtn: {
    position: 'absolute',
    top: 14,
    left: 14,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  headerWrap: {
    alignItems: 'center',
    paddingTop: 4,
    marginBottom: 16,
  },
  iconMedallion: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontFamily: fonts.bold,
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12.5,
    fontFamily: fonts.medium,
    textAlign: 'center',
  },
  contactsList: {
    gap: 12,
    marginBottom: 18,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  contactInfo: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 3,
  },
  contactName: {
    fontSize: 13.5,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  contactDesc: {
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 16,
    textAlign: 'right',
  },
  arrowBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  doneBtnText: {
    fontSize: 14,
    fontFamily: fonts.medium,
  },
});
