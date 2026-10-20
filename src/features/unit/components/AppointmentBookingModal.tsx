import { useState } from 'react';
import {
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
import type { HealthUnit } from '../entities/HealthUnit';

type AppointmentBookingModalProps = {
  visible: boolean;
  onClose: () => void;
  doctor: HealthUnit['assignedDoctor'];
  unitName: string;
};

const availableDays = [
  { id: 'sun', label: 'الأحد 25 أكتوبر', dayName: 'الأحد' },
  { id: 'tue', label: 'الثلاثاء 27 أكتوبر', dayName: 'الثلاثاء' },
  { id: 'thu', label: 'الخميس 29 أكتوبر', dayName: 'الخميس' },
];

const availableSlots = [
  '09:30 ص',
  '10:30 ص',
  '11:45 ص',
  '01:15 م',
];

const visitReasons = [
  'كشف ومتابعة دورية',
  'استشارة أعراض جديدة',
  'تجديد فحص وروشتة',
];

export function AppointmentBookingModal({
  visible,
  onClose,
  doctor,
  unitName,
}: AppointmentBookingModalProps) {
  const isDark = useThemeStore((state) => state.isDark);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedDay, setSelectedDay] = useState(availableDays[0].label);
  const [selectedSlot, setSelectedSlot] = useState(availableSlots[0]);
  const [selectedReason, setSelectedReason] = useState(visitReasons[0]);

  const bookingCode = 'UHIA-APT-2026-8842';

  const handleConfirm = () => {
    // 1. Fire real notification into notificationsStore
    useNotificationsStore.getState().addNotification({
      title: 'تم تأكيد حجز موعد طب الأسرة',
      message: `تم تثبيت موعدك مع ${doctor.name} يوم ${selectedDay} الساعة ${selectedSlot} (${selectedReason}) بـ ${unitName}.`,
      type: 'appointment',
    });

    setIsSuccess(true);
  };

  const handleClose = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={styles.backdropTouch} onPress={handleClose} />

        <View
          style={[
            styles.sheetContainer,
            {
              backgroundColor: isDark ? '#061E28' : '#FFFFFF',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.35)' : 'rgba(0, 131, 143, 0.18)',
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

          {/* Top Close Button */}
          <Pressable
            style={[
              styles.closeBtn,
              { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.08)' : '#F1F5F9' },
            ]}
            onPress={handleClose}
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

          {!isSuccess ? (
            /* STEP 1: Interactive Date & Slot Booking View */
            <ScrollView
              contentContainerStyle={styles.contentWrap}
              showsVerticalScrollIndicator={false}
            >
              {/* Doctor Emblem & Header */}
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
                  name="calendar"
                  size={28}
                  color={isDark ? '#26D0CE' : '#00838F'}
                />
              </View>

              <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                حجز موعد كشف طب الأسرة
              </Text>
              <Text style={[styles.subtitle, { color: isDark ? '#26D0CE' : '#00838F' }]}>
                {unitName} • {doctor.name}
              </Text>

              {/* 1. Select Available Day */}
              <View style={styles.sectionWrap}>
                <Text style={[styles.sectionLabel, { color: isDark ? '#E2E8F0' : '#1E293B' }]}>
                  اختر يوم الكشف المتاح (وفق جدول الطبيب)
                </Text>
                <View style={styles.chipRow}>
                  {availableDays.map((day) => {
                    const isSelected = selectedDay === day.label;
                    return (
                      <Pressable
                        key={day.id}
                        style={[
                          styles.selectionChip,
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
                                ? 'rgba(255, 255, 255, 0.1)'
                                : '#E2E8F0',
                          },
                        ]}
                        onPress={() => setSelectedDay(day.label)}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            {
                              color: isSelected
                                ? '#FFFFFF'
                                : isDark
                                  ? '#CBD5E1'
                                  : '#475569',
                              fontFamily: isSelected ? fonts.bold : fonts.medium,
                            },
                          ]}
                        >
                          {day.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* 2. Select Time Slot */}
              <View style={styles.sectionWrap}>
                <Text style={[styles.sectionLabel, { color: isDark ? '#E2E8F0' : '#1E293B' }]}>
                  اختر الفترة الزمنية المناسبة
                </Text>
                <View style={styles.chipRow}>
                  {availableSlots.map((slot) => {
                    const isSelected = selectedSlot === slot;
                    return (
                      <Pressable
                        key={slot}
                        style={[
                          styles.slotChip,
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
                                ? 'rgba(255, 255, 255, 0.1)'
                                : '#E2E8F0',
                          },
                        ]}
                        onPress={() => setSelectedSlot(slot)}
                      >
                        <Ionicons
                          name="time-outline"
                          size={14}
                          color={
                            isSelected
                              ? '#FFFFFF'
                              : isDark
                                ? '#26D0CE'
                                : '#00838F'
                          }
                        />
                        <Text
                          style={[
                            styles.slotText,
                            {
                              color: isSelected
                                ? '#FFFFFF'
                                : isDark
                                  ? '#CBD5E1'
                                  : '#475569',
                              fontFamily: isSelected ? fonts.bold : fonts.medium,
                            },
                          ]}
                        >
                          {slot}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* 3. Reason for Visit */}
              <View style={styles.sectionWrap}>
                <Text style={[styles.sectionLabel, { color: isDark ? '#E2E8F0' : '#1E293B' }]}>
                  سبب الزيارة
                </Text>
                <View style={styles.chipRow}>
                  {visitReasons.map((reason) => {
                    const isSelected = selectedReason === reason;
                    return (
                      <Pressable
                        key={reason}
                        style={[
                          styles.selectionChip,
                          {
                            backgroundColor: isSelected
                              ? isDark
                                ? 'rgba(38, 208, 206, 0.2)'
                                : '#E0F7FA'
                              : isDark
                                ? 'rgba(255, 255, 255, 0.04)'
                                : '#F8FAFC',
                            borderColor: isSelected
                              ? isDark
                                ? '#26D0CE'
                                : '#00838F'
                              : isDark
                                ? 'rgba(255, 255, 255, 0.1)'
                                : '#E2E8F0',
                          },
                        ]}
                        onPress={() => setSelectedReason(reason)}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            {
                              color: isSelected
                                ? isDark
                                  ? '#26D0CE'
                                  : '#00838F'
                                : isDark
                                  ? '#94A3B8'
                                  : '#64748B',
                              fontFamily: isSelected ? fonts.bold : fonts.medium,
                            },
                          ]}
                        >
                          {reason}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* Coverage Assurance Notice */}
              <View
                style={[
                  styles.assuranceBadge,
                  {
                    backgroundColor: isDark ? 'rgba(34, 197, 94, 0.12)' : '#F0FDF4',
                    borderColor: isDark ? 'rgba(34, 197, 94, 0.3)' : '#BBF7D0',
                  },
                ]}
              >
                <Ionicons
                  name="shield-checkmark"
                  size={16}
                  color={isDark ? '#4ADE80' : '#16A34A'}
                />
                <Text
                  style={[
                    styles.assuranceText,
                    { color: isDark ? '#86EFAC' : '#166534' },
                  ]}
                >
                  كشف معتمد ومغطى بنسبة 100% ضمن منظومة التأمين الصحي الشامل
                </Text>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionButtons}>
                <Pressable
                  style={[
                    styles.primaryBtn,
                    { backgroundColor: isDark ? '#26D0CE' : '#00838F' },
                  ]}
                  onPress={handleConfirm}
                  accessibilityRole="button"
                  accessibilityLabel="تأكيد وتثبيت الحجز"
                >
                  <Ionicons name="checkmark-sharp" size={18} color="#FFFFFF" />
                  <Text style={styles.primaryBtnText}>تأكيد وتثبيت الحجز</Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.secondaryBtn,
                    {
                      borderColor: isDark ? 'rgba(148, 163, 184, 0.3)' : '#CBD5E1',
                    },
                  ]}
                  onPress={handleClose}
                  accessibilityRole="button"
                  accessibilityLabel="إلغاء"
                >
                  <Text style={[styles.secondaryBtnText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                    إلغاء
                  </Text>
                </Pressable>
              </View>
            </ScrollView>
          ) : (
            /* STEP 2: Luxury Success State View */
            <View style={styles.contentWrap}>
              <View
                style={[
                  styles.iconMedallion,
                  {
                    backgroundColor: isDark ? 'rgba(34, 197, 94, 0.15)' : '#DCFCE7',
                    borderColor: isDark ? 'rgba(34, 197, 94, 0.4)' : '#86EFAC',
                  },
                ]}
              >
                <Ionicons
                  name="checkmark-circle"
                  size={36}
                  color={isDark ? '#4ADE80' : '#16A34A'}
                />
              </View>

              <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                تم تأكيد حجز الموعد بنجاح
              </Text>
              <Text style={[styles.subtitle, { color: isDark ? '#4ADE80' : '#15803D' }]}>
                تم تسجيل الموعد وإرسال إشعار فوري لسجلك
              </Text>

              {/* Digital Appointment Ticket */}
              <View
                style={[
                  styles.ticketCard,
                  {
                    backgroundColor: isDark ? 'rgba(2, 44, 59, 0.7)' : '#F0FDF4',
                    borderColor: isDark ? 'rgba(34, 197, 94, 0.35)' : '#BBF7D0',
                  },
                ]}
              >
                <View style={styles.ticketTopRow}>
                  <Text style={[styles.ticketCode, { color: isDark ? '#4ADE80' : '#15803D' }]}>
                    {bookingCode}
                  </Text>
                  <View style={styles.confirmedPill}>
                    <Text style={styles.confirmedPillText}>مؤكد ومسجل</Text>
                  </View>
                </View>

                <View style={styles.ticketDivider} />

                <View style={styles.ticketInfoGrid}>
                  <View style={styles.ticketInfoCol}>
                    <Text style={styles.ticketLabel}>موعد الكشف</Text>
                    <Text style={[styles.ticketVal, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                      {selectedDay}
                    </Text>
                  </View>
                  <View style={styles.ticketInfoCol}>
                    <Text style={styles.ticketLabel}>التوقيت</Text>
                    <Text style={[styles.ticketVal, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                      {selectedSlot}
                    </Text>
                  </View>
                </View>

                <View style={styles.ticketInfoGrid}>
                  <View style={styles.ticketInfoCol}>
                    <Text style={styles.ticketLabel}>الطبيب والعيادة</Text>
                    <Text style={[styles.ticketVal, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                      {doctor.name} ({doctor.clinicName})
                    </Text>
                  </View>
                </View>
              </View>

              <Text style={[styles.instructionHint, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                يرجى الحضور إلى الوحدة قبل الموعد بـ 15 دقيقة مع إبراز بطاقة الرقم القومي وبطاقة التأمين الصحي.
              </Text>

              <Pressable
                style={[
                  styles.primaryBtn,
                  {
                    backgroundColor: isDark ? '#26D0CE' : '#00838F',
                    marginTop: spacing.xs,
                  },
                ]}
                onPress={handleClose}
              >
                <Text style={styles.primaryBtnText}>تم والعودة للوحدة</Text>
              </Pressable>
            </View>
          )}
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
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1,
    borderBottomWidth: 0,
    maxHeight: '92%',
    paddingBottom: 28,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 24,
  },
  sheetHandleWrap: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  sheetHandle: {
    width: 44,
    height: 4,
    borderRadius: 2,
  },
  closeBtn: {
    position: 'absolute',
    left: 16,
    top: 14,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  contentWrap: {
    paddingHorizontal: spacing.md,
    paddingTop: 10,
    alignItems: 'center',
    gap: 12,
    paddingBottom: 16,
  },
  iconMedallion: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  title: {
    fontSize: 18,
    fontFamily: fonts.bold,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12.5,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginTop: -6,
  },
  sectionWrap: {
    width: '100%',
    gap: 6,
  },
  sectionLabel: {
    fontSize: 12,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'flex-start',
  },
  selectionChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 11.5,
    textAlign: 'center',
  },
  slotChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  slotText: {
    fontSize: 11.5,
  },
  assuranceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    width: '100%',
  },
  assuranceText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    textAlign: 'right',
    flex: 1,
    lineHeight: 16,
  },
  actionButtons: {
    width: '100%',
    gap: 8,
    marginTop: 4,
  },
  primaryBtn: {
    height: 48,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: fonts.bold,
  },
  secondaryBtn: {
    height: 44,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  secondaryBtnText: {
    fontSize: 13,
    fontFamily: fonts.medium,
  },
  ticketCard: {
    width: '100%',
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  ticketTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ticketCode: {
    fontSize: 13.5,
    fontFamily: fonts.bold,
    letterSpacing: 0.5,
  },
  confirmedPill: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radii.pill,
  },
  confirmedPillText: {
    color: '#15803D',
    fontSize: 10.5,
    fontFamily: fonts.bold,
  },
  ticketDivider: {
    height: 1,
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  ticketInfoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ticketInfoCol: {
    gap: 2,
    alignItems: 'flex-start',
  },
  ticketLabel: {
    fontSize: 10.5,
    fontFamily: fonts.regular,
    color: '#64748B',
  },
  ticketVal: {
    fontSize: 12,
    fontFamily: fonts.bold,
  },
  instructionHint: {
    fontSize: 11,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 17,
    paddingHorizontal: 8,
  },
});
