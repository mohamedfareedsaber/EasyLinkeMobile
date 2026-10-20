import { useMemo, useState } from 'react';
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

type MedicalServicesCatalogModalProps = {
  visible: boolean;
  onClose: () => void;
};

type ServiceCategory = 'all' | 'primary' | 'imaging' | 'surgery' | 'chronic' | 'lab';

type MedicalBenefit = {
  id: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  iconName: 'medkit-outline' | 'scan-outline' | 'pulse-outline' | 'flask-outline' | 'bandage-outline' | 'heart-outline';
  coverageRate: string;
  referralRule: string;
  requiredDocs: string;
  notes: string;
};

const benefitsList: MedicalBenefit[] = [
  {
    id: 'srv-1',
    title: 'الكشف السريري بالرعاية الأولية وطب الأسرة',
    category: 'primary',
    categoryLabel: 'رعاية أولية',
    iconName: 'medkit-outline',
    coverageRate: 'مغطى بالكامل 100%',
    referralRule: 'بدون إحالة مسبقة (مباشر بوحدتك المسجل بها)',
    requiredDocs: 'بطاقة الرقم القومي أو شهادة الميلاد',
    notes: 'يشمل الفحص الشامل ومتابعة الحوامل والأطفال والمسنين والتطعيمات الدورية.',
  },
  {
    id: 'srv-2',
    title: 'الأشعة التشخيصية المتقدمة والرنين والمقطعية',
    category: 'imaging',
    categoryLabel: 'أشعة ورنين',
    iconName: 'scan-outline',
    coverageRate: 'مغطى بالكامل 100%',
    referralRule: 'يتطلب إحالة وموافقة طبية إلكترونية',
    requiredDocs: 'تصريح الإحالة الرقمي بالهاتف + بطاقة التأمين',
    notes: 'رنين مغناطيسي (MRI)، مقطعية (CT)، موجات صوتية ودوبلر بالمراكز المعتمدة.',
  },
  {
    id: 'srv-3',
    title: 'العمليات الجراحية الكبرى وقسطرة القلب',
    category: 'surgery',
    categoryLabel: 'عمليات وتنويم',
    iconName: 'pulse-outline',
    coverageRate: 'مغطى بالكامل 100%',
    referralRule: 'إحالة من استشاري الوحدة واعتماد اللجنة الثلاثية',
    requiredDocs: 'ملف المريض الإلكتروني الموحد',
    notes: 'يشمل الإقامة الكاملة بالمستشفى التخصصي وكافة المستلزمات والأدوية والرعاية المركزة.',
  },
  {
    id: 'srv-4',
    title: 'صرف أدوية الأمراض المزمنة والأورام',
    category: 'chronic',
    categoryLabel: 'أدوية مزمنة',
    iconName: 'bandage-outline',
    coverageRate: 'مغطى بالكامل 100%',
    referralRule: 'تجديد الروشتة شهرياً أو ربع سنوياً من طبيب الأسرة',
    requiredDocs: 'كارت الصرف الدوائي الموحد',
    notes: 'صرف الأدوية الأصلية المعتمدة عبر صيدليات الوحدات والمستشفيات التخصصية.',
  },
  {
    id: 'srv-5',
    title: 'الفحوصات والتحاليل المخبرية الدقيقة',
    category: 'lab',
    categoryLabel: 'تحاليل مخبرية',
    iconName: 'flask-outline',
    coverageRate: 'مغطى بالكامل 100%',
    referralRule: 'إحالة إلكترونية من طبيب الأسرة بالوحدة',
    requiredDocs: 'كود التحويل الرقمي بالباركود',
    notes: 'وظائف كبد وكلى، تحاليل هرمونات، دلالات أورام، وفحوصات الدم الشاملة بالمعامل المعتمدة.',
  },
];

export function MedicalServicesCatalogModal({
  visible,
  onClose,
}: MedicalServicesCatalogModalProps) {
  const { colors, isDark } = useThemeStore();
  const [selectedCat, setSelectedCat] = useState<ServiceCategory>('all');
  const [query, setQuery] = useState('');

  const categories: { id: ServiceCategory; label: string }[] = [
    { id: 'all', label: 'الكل' },
    { id: 'primary', label: 'رعاية أولية' },
    { id: 'imaging', label: 'أشعة ورنين' },
    { id: 'surgery', label: 'عمليات' },
    { id: 'chronic', label: 'أدوية' },
    { id: 'lab', label: 'تحاليل' },
  ];

  const filtered = useMemo(() => {
    return benefitsList.filter((b) => {
      if (selectedCat !== 'all' && b.category !== selectedCat) return false;
      if (query.trim().length > 0) {
        const q = query.trim().toLowerCase();
        return b.title.toLowerCase().includes(q) || b.notes.toLowerCase().includes(q);
      }
      return true;
    });
  }, [selectedCat, query]);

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

          {/* Close button top-left */}
          <Pressable
            style={[
              styles.closeBtn,
              { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.08)' : '#F1F5F9' },
            ]}
            onPress={onClose}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="إغلاق النافذة"
          >
            <Ionicons
              name="close"
              size={18}
              color={isDark ? '#94A3B8' : '#475569'}
            />
          </Pressable>

          {/* Centered Header */}
          <View style={styles.headerBarCentered}>
            <Text
              style={[styles.headerTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}
            >
              حزمة الخدمات الطبية المعتمدة
            </Text>
            <Text
              style={[styles.headerSub, { color: isDark ? '#26D0CE' : '#00838F' }]}
            >
              دليل المنافع ومسارات الرعاية بالتأمين الصحي الشامل
            </Text>
          </View>

          {/* Search bar */}
          <View style={styles.searchWrap}>
            <View
              style={[
                styles.searchBox,
                {
                  backgroundColor: isDark ? colors.surface : '#FFFFFF',
                  borderColor: isDark ? colors.border : '#E2E8F0',
                },
              ]}
            >
              <Ionicons
                name="search-outline"
                size={18}
                color={isDark ? '#26D0CE' : '#00838F'}
              />
              <TextInput
                style={[styles.searchInput, { color: isDark ? '#FFFFFF' : '#082531' }]}
                value={query}
                onChangeText={setQuery}
                placeholder="ابحث باسم الخدمة، العملية، أو الفحص..."
                placeholderTextColor={isDark ? '#64748B' : '#94A3B8'}
                textAlign="right"
              />
              {query.length > 0 && (
                <Pressable onPress={() => setQuery('')}>
                  <Ionicons name="close-circle" size={16} color="#94A3B8" />
                </Pressable>
              )}
            </View>
          </View>

          {/* Category Tabs */}
          <View style={styles.catTabsRow}>
            {categories.map((cat) => {
              const isSelected = selectedCat === cat.id;
              return (
                <Pressable
                  key={cat.id}
                  style={[
                    styles.catTab,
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
                  onPress={() => setSelectedCat(cat.id)}
                >
                  <Text
                    style={[
                      styles.catTabText,
                      {
                        color: isSelected ? '#FFFFFF' : isDark ? '#CBD5E1' : '#475569',
                        fontFamily: isSelected ? fonts.bold : fonts.medium,
                      },
                    ]}
                  >
                    {cat.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Benefits Scroll List */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollBody}
          >
            {filtered.map((item) => (
              <View
                key={item.id}
                style={[
                  styles.benefitCard,
                  {
                    backgroundColor: isDark ? colors.surface : '#FFFFFF',
                    borderColor: isDark ? 'rgba(38, 208, 206, 0.18)' : '#E2E8F0',
                  },
                ]}
              >
                <View style={styles.cardTopRow}>
                  <View
                    style={[
                      styles.coveragePill,
                      {
                        backgroundColor: isDark ? 'rgba(34, 197, 94, 0.15)' : '#DCFCE7',
                      },
                    ]}
                  >
                    <Ionicons name="shield-checkmark" size={12} color="#16A34A" />
                    <Text style={styles.coverageText}>{item.coverageRate}</Text>
                  </View>

                  <View style={styles.titleWithIcon}>
                    <Text
                      style={[styles.benefitTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}
                    >
                      {item.title}
                    </Text>
                    <View
                      style={[
                        styles.iconWrap,
                        {
                          backgroundColor: isDark
                            ? 'rgba(38, 208, 206, 0.15)'
                            : '#E0F7FA',
                        },
                      ]}
                    >
                      <Ionicons
                        name={item.iconName}
                        size={18}
                        color={isDark ? '#26D0CE' : '#00838F'}
                      />
                    </View>
                  </View>
                </View>

                <Text
                  style={[styles.notesText, { color: isDark ? colors.textMuted : '#64748B' }]}
                >
                  {item.notes}
                </Text>

                <View style={styles.rulesGrid}>
                  <View style={styles.ruleItem}>
                    <Ionicons
                      name="git-branch-outline"
                      size={13}
                      color={isDark ? '#26D0CE' : '#00838F'}
                    />
                    <Text
                      style={[styles.ruleText, { color: isDark ? '#CBD5E1' : '#334155' }]}
                    >
                      الإحالة: {item.referralRule}
                    </Text>
                  </View>

                  <View style={styles.ruleItem}>
                    <Ionicons
                      name="document-text-outline"
                      size={13}
                      color={isDark ? '#10B981' : '#059669'}
                    />
                    <Text
                      style={[styles.ruleText, { color: isDark ? '#CBD5E1' : '#334155' }]}
                    >
                      المستندات: {item.requiredDocs}
                    </Text>
                  </View>
                </View>
              </View>
            ))}

            <Pressable
              style={[
                styles.doneBtn,
                { backgroundColor: isDark ? '#26D0CE' : '#00838F' },
              ]}
              onPress={onClose}
            >
              <Text style={styles.doneBtnText}>إغلاق الدليل</Text>
            </Pressable>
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
    maxHeight: '90%',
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
  headerTitle: {
    fontSize: 16,
    fontFamily: fonts.bold,
    textAlign: 'center',
  },
  headerSub: {
    fontSize: 11,
    fontFamily: fonts.medium,
    textAlign: 'center',
  },
  searchWrap: {
    paddingHorizontal: spacing.md,
    paddingTop: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 12.5,
    fontFamily: fonts.medium,
    paddingVertical: 0,
  },
  catTabsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    gap: 6,
    flexWrap: 'wrap',
  },
  catTab: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  catTabText: {
    fontSize: 11,
  },
  scrollBody: {
    paddingHorizontal: spacing.md,
    gap: 10,
    paddingBottom: 16,
  },
  benefitCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    gap: 8,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    justifyContent: 'flex-end',
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitTitle: {
    fontSize: 13,
    fontFamily: fonts.bold,
    textAlign: 'right',
    flex: 1,
  },
  coveragePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.pill,
  },
  coverageText: {
    color: '#16A34A',
    fontSize: 10,
    fontFamily: fonts.bold,
  },
  notesText: {
    fontSize: 11.5,
    fontFamily: fonts.regular,
    textAlign: 'right',
    lineHeight: 17,
  },
  rulesGrid: {
    gap: 4,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    justifyContent: 'flex-end',
  },
  ruleText: {
    fontSize: 10.5,
    fontFamily: fonts.medium,
    textAlign: 'right',
  },
  doneBtn: {
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  doneBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontFamily: fonts.bold,
  },
});
