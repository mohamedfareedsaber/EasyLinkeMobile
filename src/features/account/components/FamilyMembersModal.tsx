import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, useThemeStore } from '@/core/theme';
import type { FamilyMember } from '../entities/AccountData';

type FamilyMembersModalProps = {
  visible: boolean;
  onClose: () => void;
  members: FamilyMember[];
  familyFileId: string;
};

export function FamilyMembersModal({
  visible,
  onClose,
  members,
  familyFileId,
}: FamilyMembersModalProps) {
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
                name="people"
                size={30}
                color={isDark ? '#26D0CE' : '#00838F'}
              />
            </View>

            <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}>
              أفراد الأسرة المشمولين
            </Text>

            <View
              style={[
                styles.filePill,
                {
                  backgroundColor: isDark ? 'rgba(2, 44, 59, 0.6)' : '#F1F5F9',
                  borderColor: isDark ? 'rgba(38, 208, 206, 0.2)' : '#E2E8F0',
                },
              ]}
            >
              <Ionicons name="folder-outline" size={13} color={isDark ? '#26D0CE' : '#00838F'} />
              <Text style={[styles.filePillText, { color: isDark ? '#C5D8E2' : '#475569' }]}>
                الملف العائلي: {familyFileId}
              </Text>
            </View>
          </View>

          {/* Members List */}
          <ScrollView style={styles.listScroll} showsVerticalScrollIndicator={false}>
            {members.map((member) => (
              <View
                key={member.id}
                style={[
                  styles.memberCard,
                  {
                    backgroundColor: isDark ? 'rgba(2, 44, 59, 0.5)' : '#F8FAFC',
                    borderColor: isDark ? 'rgba(38, 208, 206, 0.15)' : '#E2E8F0',
                  },
                ]}
              >
                <View style={styles.memberTopRow}>
                  <View
                    style={[
                      styles.statusPill,
                      {
                        backgroundColor: isDark ? 'rgba(34, 197, 94, 0.14)' : '#DCFCE7',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusPillText,
                        { color: isDark ? '#4ADE80' : '#16A34A' },
                      ]}
                    >
                      {member.coverageStatusLabel}
                    </Text>
                  </View>

                  <View style={styles.memberIdentity}>
                    <Text style={[styles.memberName, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                      {member.name}
                    </Text>
                    <View style={styles.relationTag}>
                      <Text style={[styles.relationText, { color: isDark ? '#26D0CE' : '#00838F' }]}>
                        {member.relation} • {member.age} سنة
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={styles.idRow}>
                  <Text style={[styles.idText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                    الرقم القومي: {member.nationalId}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>

          {/* Close Button */}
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
    maxHeight: '85%',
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
    marginBottom: 14,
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
    marginBottom: 6,
  },
  filePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  filePillText: {
    fontSize: 12,
    fontFamily: fonts.medium,
  },
  listScroll: {
    maxHeight: 280,
    marginBottom: 16,
  },
  memberCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    marginBottom: 10,
    gap: 6,
  },
  memberTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  memberIdentity: {
    alignItems: 'flex-end',
    gap: 2,
  },
  memberName: {
    fontSize: 14,
    fontFamily: fonts.bold,
  },
  relationTag: {
    marginTop: 1,
  },
  relationText: {
    fontSize: 11,
    fontFamily: fonts.semiBold,
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusPillText: {
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  idRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  idText: {
    fontSize: 11,
    fontFamily: fonts.regular,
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
