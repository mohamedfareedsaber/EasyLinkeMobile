import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';
import type { AccountProfile } from '../entities/AccountData';

type CoverageDetailModalProps = {
  visible: boolean;
  onClose: () => void;
  profile: AccountProfile;
};

export function CoverageDetailModal({
  visible,
  onClose,
  profile,
}: CoverageDetailModalProps) {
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
                name="shield-checkmark"
                size={30}
                color={isDark ? '#26D0CE' : '#00838F'}
              />
            </View>

            <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}>
              بيانات الاشتراك والتغطية
            </Text>
            <Text style={[styles.subtitle, { color: isDark ? '#26D0CE' : '#00838F' }]}>
              الهيئة العامة للتأمين الصحي الشامل
            </Text>
          </View>

          {/* Details Box */}
          <View
            style={[
              styles.box,
              {
                backgroundColor: isDark ? 'rgba(2, 44, 59, 0.6)' : '#F8FAFC',
                borderColor: isDark ? 'rgba(38, 208, 206, 0.2)' : '#E2E8F0',
              },
            ]}
          >
            <View style={styles.row}>
              <Text style={[styles.label, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                حالة التغطية:
              </Text>
              <View style={styles.activePill}>
                <View style={styles.dot} />
                <Text style={styles.activePillText}>{profile.coverageStatusLabel} ونشطة</Text>
              </View>
            </View>

            <View style={styles.sep} />

            <View style={styles.row}>
              <Text style={[styles.label, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                جهة العمل / الفئة:
              </Text>
              <Text style={[styles.value, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                {profile.employerCategory}
              </Text>
            </View>

            <View style={styles.sep} />

            <View style={styles.row}>
              <Text style={[styles.label, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                المحافظة المسجلة:
              </Text>
              <Text style={[styles.value, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                {profile.governorate} (المرحلة الأولى)
              </Text>
            </View>

            <View style={styles.sep} />

            <View style={styles.row}>
              <Text style={[styles.label, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                الملف العائلي:
              </Text>
              <Text style={[styles.value, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                {profile.familyFileId}
              </Text>
            </View>
          </View>

          {/* Notice Chip */}
          <View
            style={[
              styles.noticeBox,
              {
                backgroundColor: isDark ? 'rgba(34, 197, 94, 0.12)' : '#F0FDF4',
                borderColor: isDark ? 'rgba(34, 197, 94, 0.3)' : '#BBF7D0',
              },
            ]}
          >
            <Ionicons name="checkmark-circle-outline" size={16} color={isDark ? '#4ADE80' : '#16A34A'} />
            <Text style={[styles.noticeText, { color: isDark ? '#86EFAC' : '#166534' }]}>
              التغطية تشمل كافة العمليات الجراحية والفحوصات وصرف الأدوية بنسبة 100%.
            </Text>
          </View>

          <Pressable
            style={[
              styles.doneBtn,
              { backgroundColor: isDark ? '#26D0CE' : '#00838F' },
            ]}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="إغلاق"
          >
            <Text style={styles.doneBtnText}>إغلاق</Text>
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
  box: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 8,
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 12.5,
    fontFamily: fonts.medium,
  },
  value: {
    fontSize: 13,
    fontFamily: fonts.bold,
  },
  activePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: '#DCFCE7',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#16A34A',
  },
  activePillText: {
    color: '#166534',
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  sep: {
    height: 1,
    backgroundColor: 'rgba(148, 163, 184, 0.15)',
    marginVertical: 2,
  },
  noticeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  noticeText: {
    flex: 1,
    fontSize: 11,
    fontFamily: fonts.semiBold,
    lineHeight: 16,
    textAlign: 'right',
  },
  doneBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 14,
  },
  doneBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: fonts.bold,
  },
});
