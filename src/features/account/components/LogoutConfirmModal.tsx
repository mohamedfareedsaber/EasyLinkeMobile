import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';

type LogoutConfirmModalProps = {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function LogoutConfirmModal({
  visible,
  onClose,
  onConfirm,
}: LogoutConfirmModalProps) {
  const isDark = useThemeStore((state) => state.isDark);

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
              borderColor: isDark ? 'rgba(239, 68, 68, 0.35)' : 'rgba(239, 68, 68, 0.2)',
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
            accessibilityLabel="إلغاء"
          >
            <Ionicons
              name="close"
              size={20}
              color={isDark ? '#94A3B8' : '#475569'}
            />
          </Pressable>

          <View style={styles.contentWrap}>
            {/* Warning Medallion */}
            <View
              style={[
                styles.iconMedallion,
                {
                  backgroundColor: isDark ? 'rgba(239, 68, 68, 0.15)' : '#FEE2E2',
                  borderColor: isDark ? 'rgba(239, 68, 68, 0.4)' : '#FCA5A5',
                },
              ]}
            >
              <Ionicons
                name="log-out-outline"
                size={30}
                color={isDark ? '#F87171' : '#DC2626'}
              />
            </View>

            <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}>
              تسجيل الخروج من الحساب
            </Text>

            <Text style={[styles.desc, { color: isDark ? '#94A3B8' : '#64748B' }]}>
              هل أنت متأكد من رغبتك في تسجيل الخروج؟ يمكنك تسجيل الدخول مجددًا في أي وقت بالرقم القومي.
            </Text>

            {/* Action Buttons */}
            <View style={styles.actionsWrap}>
              <Pressable
                style={[
                  styles.confirmBtn,
                  { backgroundColor: isDark ? '#EF4444' : '#DC2626' },
                ]}
                onPress={onConfirm}
                accessibilityRole="button"
                accessibilityLabel="تأكيد الخروج"
              >
                <Ionicons name="log-out-outline" size={18} color="#FFFFFF" />
                <Text style={styles.confirmBtnText}>تأكيد الخروج</Text>
              </Pressable>

              <Pressable
                style={[
                  styles.cancelBtn,
                  {
                    borderColor: isDark ? 'rgba(148, 163, 184, 0.3)' : '#CBD5E1',
                  },
                ]}
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="إلغاء والتراجع"
              >
                <Text style={[styles.cancelBtnText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                  إلغاء والتراجع
                </Text>
              </Pressable>
            </View>
          </View>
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
    paddingHorizontal: 22,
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
    maxWidth: 380,
    borderRadius: 24,
    borderWidth: 1.5,
    padding: 22,
    position: 'relative',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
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
  contentWrap: {
    alignItems: 'center',
    paddingTop: 8,
  },
  iconMedallion: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 17,
    fontFamily: fonts.bold,
    textAlign: 'center',
    marginBottom: 6,
  },
  desc: {
    fontSize: 13,
    fontFamily: fonts.regular,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  actionsWrap: {
    width: '100%',
    gap: 10,
  },
  confirmBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 14,
  },
  confirmBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: fonts.bold,
  },
  cancelBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: 14,
    borderWidth: 1,
  },
  cancelBtnText: {
    fontSize: 13.5,
    fontFamily: fonts.medium,
  },
});
