import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, radii, spacing, useThemeStore } from '@/core/theme';
import type { MedicalRequestUrgency } from '../entities/MedicalRequest';
import { useRequestsStore } from '../model/requestsStore';

type CreateMedicalRequestModalProps = {
  visible: boolean;
  onClose: () => void;
};

const serviceTypes = [
  {
    id: 'referral_hospital',
    title: 'إحالة لمستشفى تخصصي',
    category: 'إحالات علاجية ومستشفيات',
    iconName: 'business-outline' as const,
    defaultProvider: 'مستشفى التضامن التخصصي',
    defaultAddress: 'شارع 23 يوليو، حي الشرق، بورسعيد',
  },
  {
    id: 'imaging_approval',
    title: 'طلب موافقة أشعة ورنين',
    category: 'أشعة تشخيصية متقدمة',
    iconName: 'scan-outline' as const,
    defaultProvider: 'مركز النيل للأشعة التخصصي',
    defaultAddress: 'حي المناخ، ش الشهيد عاطف السادات',
  },
  {
    id: 'lab_approval',
    title: 'فحوصات وتحاليل معتمدة',
    category: 'تحاليل مخبرية دقيقة',
    iconName: 'flask-outline' as const,
    defaultProvider: 'معامل البرج المعتمدة',
    defaultAddress: 'ميدان المنشية، بورسعيد',
  },
  {
    id: 'specialist_consult',
    title: 'استشارة عيادة تخصصية',
    category: 'عيادات تخصصية خارجية',
    iconName: 'pulse-outline' as const,
    defaultProvider: 'مستشفى السلام الدولي التخصصي',
    defaultAddress: 'حي الزهور، بورسعيد',
  },
];

const specialties = [
  'عظام ومفاصل',
  'باطنة وجهاز هضمي',
  'قلب وأوعية دموية',
  'رمد وجراحة عيون',
  'علاج طبيعي وتأهيل',
  'أنف وأذن وحنجرة',
];

export function CreateMedicalRequestModal({
  visible,
  onClose,
}: CreateMedicalRequestModalProps) {
  const { isDark } = useThemeStore();
  const addRequest = useRequestsStore((state) => state.addRequest);

  const [selectedType, setSelectedType] = useState(serviceTypes[0]);
  const [selectedSpecialty, setSelectedSpecialty] = useState(specialties[0]);
  const [urgency, setUrgency] = useState<MedicalRequestUrgency>('عادي');
  const [symptomsNote, setSymptomsNote] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');

  const handleSubmit = () => {
    const fullTitle = `${selectedType.title} — ${selectedSpecialty}`;
    const newReq = addRequest({
      title: fullTitle,
      category: selectedType.category,
      iconName: selectedType.iconName,
      providerName: selectedType.defaultProvider,
      providerAddress: selectedType.defaultAddress,
      providerPhone: '19911',
      referralUnit: 'وحدة طب أسرة العرب',
      doctorName: 'د. سارة محمود إبراهيم',
      urgency,
      preparationNotes: [
        'يرجى مراجعة الوحدة في حال طرأت أعراض حادة جديدة.',
        'إحضار بطاقة الرقم القومي وبطاقة التأمين الصحي الشامل عند مراجعة مقدم الخدمة.',
      ],
    });

    setGeneratedCode(newReq.id);
    setIsSuccess(true);
  };

  const handleClose = () => {
    setIsSuccess(false);
    setSymptomsNote('');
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

          {/* Close Button */}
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
            /* STEP 1: Form Inputs */
            <ScrollView
              contentContainerStyle={styles.contentWrap}
              showsVerticalScrollIndicator={false}
            >
              {/* Header Title Centered */}
              <View style={styles.headerBlock}>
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
                    name="add-circle"
                    size={28}
                    color={isDark ? '#26D0CE' : '#00838F'}
                  />
                </View>

                <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                  تقديم طلب طبي أو إحالة جديدة
                </Text>
                <Text style={[styles.subtitle, { color: isDark ? '#26D0CE' : '#00838F' }]}>
                  سيتم فحص الطلب بواسطة اللجنة الطبية المركزية وإشعارك فوراً
                </Text>
              </View>

              {/* 1. Request Type */}
              <View style={styles.sectionWrap}>
                <Text style={[styles.sectionLabel, { color: isDark ? '#E2E8F0' : '#1E293B' }]}>
                  نوع الخدمة المطلوبة
                </Text>
                <View style={styles.typesGrid}>
                  {serviceTypes.map((type) => {
                    const isSelected = selectedType.id === type.id;
                    return (
                      <Pressable
                        key={type.id}
                        style={[
                          styles.typeCard,
                          {
                            backgroundColor: isSelected
                              ? isDark
                                ? 'rgba(38, 208, 206, 0.18)'
                                : '#E0F7FA'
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
                        onPress={() => setSelectedType(type)}
                      >
                        <Ionicons
                          name={type.iconName}
                          size={20}
                          color={
                            isSelected
                              ? isDark
                                ? '#26D0CE'
                                : '#00838F'
                              : isDark
                                ? '#94A3B8'
                                : '#64748B'
                          }
                        />
                        <Text
                          style={[
                            styles.typeCardText,
                            {
                              color: isSelected
                                ? isDark
                                  ? '#FFFFFF'
                                  : '#082531'
                                : isDark
                                  ? '#94A3B8'
                                  : '#64748B',
                              fontFamily: isSelected ? fonts.bold : fonts.medium,
                            },
                          ]}
                        >
                          {type.title}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* 2. Medical Specialty */}
              <View style={styles.sectionWrap}>
                <Text style={[styles.sectionLabel, { color: isDark ? '#E2E8F0' : '#1E293B' }]}>
                  التخصص الطبي المرتبط
                </Text>
                <View style={styles.specialtyRow}>
                  {specialties.map((spec) => {
                    const isSelected = selectedSpecialty === spec;
                    return (
                      <Pressable
                        key={spec}
                        style={[
                          styles.specialtyChip,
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
                        onPress={() => setSelectedSpecialty(spec)}
                      >
                        <Text
                          style={[
                            styles.specialtyChipText,
                            {
                              color: isSelected ? '#FFFFFF' : isDark ? '#CBD5E1' : '#475569',
                              fontFamily: isSelected ? fonts.bold : fonts.medium,
                            },
                          ]}
                        >
                          {spec}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* 3. Urgency Selection */}
              <View style={styles.sectionWrap}>
                <Text style={[styles.sectionLabel, { color: isDark ? '#E2E8F0' : '#1E293B' }]}>
                  درجة الأولوية
                </Text>
                <View style={styles.urgencyRow}>
                  {(['عادي', 'عاجل'] as MedicalRequestUrgency[]).map((level) => {
                    const isSelected = urgency === level;
                    const isUrgent = level === 'عاجل';
                    return (
                      <Pressable
                        key={level}
                        style={[
                          styles.urgencyChip,
                          {
                            backgroundColor: isSelected
                              ? isUrgent
                                ? isDark
                                  ? 'rgba(239, 68, 68, 0.2)'
                                  : '#FEE2E2'
                                : isDark
                                  ? 'rgba(38, 208, 206, 0.2)'
                                  : '#E0F7FA'
                              : isDark
                                ? 'rgba(255, 255, 255, 0.04)'
                                : '#F8FAFC',
                            borderColor: isSelected
                              ? isUrgent
                                ? '#EF4444'
                                : isDark
                                  ? '#26D0CE'
                                  : '#00838F'
                              : isDark
                                ? 'rgba(255, 255, 255, 0.08)'
                                : '#E2E8F0',
                          },
                        ]}
                        onPress={() => setUrgency(level)}
                      >
                        <Ionicons
                          name={isUrgent ? 'flash-outline' : 'time-outline'}
                          size={14}
                          color={
                            isSelected
                              ? isUrgent
                                ? '#EF4444'
                                : isDark
                                  ? '#26D0CE'
                                  : '#00838F'
                              : isDark
                                ? '#94A3B8'
                                : '#64748B'
                          }
                        />
                        <Text
                          style={[
                            styles.urgencyChipText,
                            {
                              color: isSelected
                                ? isUrgent
                                  ? '#EF4444'
                                  : isDark
                                    ? '#26D0CE'
                                    : '#00838F'
                                : isDark
                                  ? '#94A3B8'
                                  : '#64748B',
                              fontFamily: isSelected ? fonts.bold : fonts.medium,
                            },
                          ]}
                        >
                          {level === 'عاجل' ? 'عاجل (خلال 24 ساعة)' : 'عادي (إجراء مجدول)'}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* 4. Notes input */}
              <View style={styles.sectionWrap}>
                <Text style={[styles.sectionLabel, { color: isDark ? '#E2E8F0' : '#1E293B' }]}>
                  ملاحظات أو أعراض مختصرة (اختياري)
                </Text>
                <TextInput
                  style={[
                    styles.noteInput,
                    {
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : '#F8FAFC',
                      borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#E2E8F0',
                      color: isDark ? '#FFFFFF' : '#082531',
                    },
                  ]}
                  value={symptomsNote}
                  onChangeText={setSymptomsNote}
                  placeholder="اكتب أي تفاصيل تساعد الطبيب المسؤول في تسريع الموافقة..."
                  placeholderTextColor={isDark ? '#64748B' : '#94A3B8'}
                  multiline
                  numberOfLines={3}
                  textAlign="right"
                />
              </View>

              {/* Submit Buttons */}
              <View style={styles.actionsWrap}>
                <Pressable
                  style={[
                    styles.submitBtn,
                    { backgroundColor: isDark ? '#26D0CE' : '#00838F' },
                  ]}
                  onPress={handleSubmit}
                >
                  <Ionicons name="send-outline" size={18} color="#FFFFFF" />
                  <Text style={styles.submitBtnText}>إرسال الطلب واعتماده</Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.cancelBtn,
                    { borderColor: isDark ? 'rgba(148, 163, 184, 0.3)' : '#CBD5E1' },
                  ]}
                  onPress={handleClose}
                >
                  <Text style={[styles.cancelBtnText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                    إلغاء
                  </Text>
                </Pressable>
              </View>
            </ScrollView>
          ) : (
            /* STEP 2: Submission Success View */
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
                تم تسجيل وإرسال طلبك الطبي
              </Text>
              <Text style={[styles.subtitle, { color: isDark ? '#4ADE80' : '#15803D' }]}>
                أُضيف الطلب إلى قائمتك وتم إرسال إشعار فوري بحالته
              </Text>

              <View
                style={[
                  styles.successCard,
                  {
                    backgroundColor: isDark ? 'rgba(2, 44, 59, 0.7)' : '#F0FDF4',
                    borderColor: isDark ? 'rgba(34, 197, 94, 0.35)' : '#BBF7D0',
                  },
                ]}
              >
                <View style={styles.successRow}>
                  <Text style={[styles.successCode, { color: isDark ? '#4ADE80' : '#15803D' }]}>
                    {generatedCode}
                  </Text>
                  <View style={styles.underReviewPill}>
                    <Text style={styles.underReviewPillText}>قيد المراجعة</Text>
                  </View>
                </View>

                <View style={styles.ticketDivider} />

                <Text style={[styles.successTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
                  {selectedType.title} — {selectedSpecialty}
                </Text>
                <Text style={[styles.successProvider, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                  مقدم الخدمة المقترح: {selectedType.defaultProvider}
                </Text>
              </View>

              <Pressable
                style={[
                  styles.submitBtn,
                  { backgroundColor: isDark ? '#26D0CE' : '#00838F', width: '100%' },
                ]}
                onPress={handleClose}
              >
                <Text style={styles.submitBtnText}>عرض قائمة الطلبات</Text>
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
    paddingTop: 8,
    alignItems: 'center',
    gap: 14,
    paddingBottom: 20,
  },
  headerBlock: {
    alignItems: 'center',
    gap: 4,
  },
  iconMedallion: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 17.5,
    fontFamily: fonts.bold,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 300,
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
  typesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    flexBasis: '48%',
    flexGrow: 1,
  },
  typeCardText: {
    fontSize: 12,
    flex: 1,
    textAlign: 'right',
  },
  specialtyRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  specialtyChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  specialtyChipText: {
    fontSize: 11.5,
  },
  urgencyRow: {
    flexDirection: 'row',
    gap: 10,
  },
  urgencyChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
  },
  urgencyChipText: {
    fontSize: 12,
  },
  noteInput: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 12.5,
    fontFamily: fonts.regular,
    minHeight: 70,
    textAlignVertical: 'top',
  },
  actionsWrap: {
    width: '100%',
    gap: 8,
    marginTop: 4,
  },
  submitBtn: {
    height: 48,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: fonts.bold,
  },
  cancelBtn: {
    height: 44,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  cancelBtnText: {
    fontSize: 13,
    fontFamily: fonts.medium,
  },
  successCard: {
    width: '100%',
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  successRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  successCode: {
    fontSize: 14,
    fontFamily: fonts.bold,
    letterSpacing: 0.5,
  },
  underReviewPill: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radii.pill,
  },
  underReviewPillText: {
    color: '#2563EB',
    fontSize: 10.5,
    fontFamily: fonts.bold,
  },
  ticketDivider: {
    height: 1,
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  successTitle: {
    fontSize: 14,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  successProvider: {
    fontSize: 11.5,
    fontFamily: fonts.regular,
    textAlign: 'right',
  },
});
