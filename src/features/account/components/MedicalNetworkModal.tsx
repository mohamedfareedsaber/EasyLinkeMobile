import { useMemo, useState } from 'react';
import {
  Linking,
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

type MedicalNetworkModalProps = {
  visible: boolean;
  onClose: () => void;
};

type FacilityType = 'all' | 'hospital' | 'imaging' | 'lab';

type MedicalFacility = {
  id: string;
  name: string;
  type: FacilityType;
  typeLabel: string;
  address: string;
  phone: string;
  hours: string;
  specialties: string[];
};

const accreditedNetwork: MedicalFacility[] = [
  {
    id: 'fac-1',
    name: 'مستشفى التضامن التخصصي',
    type: 'hospital',
    typeLabel: 'مستشفى جراحي ورعاية مركزة',
    address: 'شارع 23 يوليو، حي الشرق، بورسعيد',
    phone: '0663321500',
    hours: 'طوارئ واستقبال 24 ساعة',
    specialties: ['عظام', 'أورام', 'جراحة عامة', 'عناية مركزة'],
  },
  {
    id: 'fac-2',
    name: 'مستشفى السلام الدولي التخصصي',
    type: 'hospital',
    typeLabel: 'مستشفى تخصصي متقدم',
    address: 'حي الزهور، بجوار ديوان المحافظة، بورسعيد',
    phone: '0663789000',
    hours: 'طوارئ واستقبال 24 ساعة',
    specialties: ['قلب وقسطرة', 'باطنة وكلى', 'رمد وجراحة عيون'],
  },
  {
    id: 'fac-3',
    name: 'مركز النيل للأشعة التخصصي',
    type: 'imaging',
    typeLabel: 'مركز أشعة تشخيصية معتمد',
    address: 'ش الشهيد عاطف السادات، حي المناخ، بورسعيد',
    phone: '0663248900',
    hours: 'يومياً 8:00 ص - 11:00 م',
    specialties: ['رنين مغناطيسي (MRI)', 'أشعة مقطعية (CT)', 'سونار ودوبلر'],
  },
  {
    id: 'fac-4',
    name: 'معامل البرج المعتمدة (فرع المنشية)',
    type: 'lab',
    typeLabel: 'معمل تحاليل مخبرية معتمد',
    address: 'ميدان المنشية، برج الأطباء، بورسعيد',
    phone: '19911',
    hours: 'يومياً 7:30 ص - 10:30 م',
    specialties: ['تحاليل دم شاملة', 'وظائف أعضاء', 'باثولوجي ودلالات'],
  },
  {
    id: 'fac-5',
    name: 'مستشفى دار صحة المرأة',
    type: 'hospital',
    typeLabel: 'مستشفى تخصصي نساء وتوليد',
    address: 'شارع سعد زغلول، حي العرب، بورسعيد',
    phone: '0663200150',
    hours: 'طوارئ 24 ساعة',
    specialties: ['نساء وتوليد', 'حضانات أطفال مبتسرين', 'أشعة ماموجرام'],
  },
];

export function MedicalNetworkModal({ visible, onClose }: MedicalNetworkModalProps) {
  const { colors, isDark } = useThemeStore();
  const [selectedType, setSelectedType] = useState<FacilityType>('all');
  const [query, setQuery] = useState('');

  const typeTabs: { id: FacilityType; label: string }[] = [
    { id: 'all', label: 'الكل' },
    { id: 'hospital', label: 'مستشفيات' },
    { id: 'imaging', label: 'مراكز أشعة' },
    { id: 'lab', label: 'معامل تحاليل' },
  ];

  const filtered = useMemo(() => {
    return accreditedNetwork.filter((item) => {
      if (selectedType !== 'all' && item.type !== selectedType) return false;
      if (query.trim().length > 0) {
        const q = query.trim().toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.address.toLowerCase().includes(q) ||
          item.specialties.some((s) => s.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [selectedType, query]);

  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone}`).catch(() => {});
  };

  const handleMaps = (name: string, address: string) => {
    const q = encodeURIComponent(`${name} ${address}`);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${q}`).catch(() => {});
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
              الشبكة الطبية المعتمدة
            </Text>
            <Text
              style={[styles.headerSub, { color: isDark ? '#26D0CE' : '#00838F' }]}
            >
              المستشفيات، المراكز المتخصصة، ومعامل التحاليل ببورسعيد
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
                placeholder="ابحث باسم المستشفى، المركز، أو التخصص..."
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

          {/* Filter Tabs */}
          <View style={styles.filterTabsRow}>
            {typeTabs.map((tab) => {
              const isSelected = selectedType === tab.id;
              return (
                <Pressable
                  key={tab.id}
                  style={[
                    styles.tabPill,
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
                  onPress={() => setSelectedType(tab.id)}
                >
                  <Text
                    style={[
                      styles.tabPillText,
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

          {/* Facility List */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollBody}
          >
            {filtered.map((item) => (
              <View
                key={item.id}
                style={[
                  styles.facilityCard,
                  {
                    backgroundColor: isDark ? colors.surface : '#FFFFFF',
                    borderColor: isDark ? 'rgba(38, 208, 206, 0.18)' : '#E2E8F0',
                  },
                ]}
              >
                <View style={styles.facilityTopRow}>
                  <View
                    style={[
                      styles.typeBadge,
                      {
                        backgroundColor: isDark
                          ? 'rgba(38, 208, 206, 0.15)'
                          : '#E0F7FA',
                      },
                    ]}
                  >
                    <Text
                      style={[styles.typeBadgeText, { color: isDark ? '#26D0CE' : '#00838F' }]}
                    >
                      {item.typeLabel}
                    </Text>
                  </View>

                  <Text
                    style={[styles.facilityName, { color: isDark ? '#FFFFFF' : '#082531' }]}
                  >
                    {item.name}
                  </Text>
                </View>

                <View style={styles.infoRow}>
                  <Ionicons name="location-outline" size={14} color="#64748B" />
                  <Text
                    style={[styles.addressText, { color: isDark ? colors.textMuted : '#64748B' }]}
                  >
                    {item.address}
                  </Text>
                </View>

                <View style={styles.infoRow}>
                  <Ionicons name="time-outline" size={14} color="#10B981" />
                  <Text
                    style={[styles.hoursText, { color: isDark ? '#4ADE80' : '#15803D' }]}
                  >
                    {item.hours}
                  </Text>
                </View>

                {/* Specialties tags */}
                <View style={styles.specialtiesWrap}>
                  {item.specialties.map((s, idx) => (
                    <View
                      key={idx}
                      style={[
                        styles.specChip,
                        {
                          backgroundColor: isDark
                            ? 'rgba(255, 255, 255, 0.04)'
                            : '#F1F5F9',
                        },
                      ]}
                    >
                      <Text
                        style={[styles.specChipText, { color: isDark ? '#CBD5E1' : '#475569' }]}
                      >
                        {s}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* Actions: Call & Map */}
                <View style={styles.cardActionsRow}>
                  <Pressable
                    style={[
                      styles.actionBtn,
                      {
                        backgroundColor: isDark
                          ? 'rgba(38, 208, 206, 0.15)'
                          : '#E0F7FA',
                        borderColor: isDark
                          ? 'rgba(38, 208, 206, 0.3)'
                          : '#B2EBF2',
                      },
                    ]}
                    onPress={() => handleCall(item.phone)}
                  >
                    <Ionicons
                      name="call-outline"
                      size={14}
                      color={isDark ? '#26D0CE' : '#00838F'}
                    />
                    <Text
                      style={[styles.actionBtnText, { color: isDark ? '#26D0CE' : '#00838F' }]}
                    >
                      اتصال بالمنشأة
                    </Text>
                  </Pressable>

                  <Pressable
                    style={[
                      styles.actionBtn,
                      {
                        backgroundColor: isDark
                          ? 'rgba(255, 255, 255, 0.05)'
                          : '#F1F5F9',
                        borderColor: isDark
                          ? 'rgba(255, 255, 255, 0.1)'
                          : '#E2E8F0',
                      },
                    ]}
                    onPress={() => handleMaps(item.name, item.address)}
                  >
                    <Ionicons
                      name="navigate-outline"
                      size={14}
                      color={isDark ? '#CBD5E1' : '#475569'}
                    />
                    <Text
                      style={[styles.actionBtnText, { color: isDark ? '#CBD5E1' : '#475569' }]}
                    >
                      الاتجاهات بالخريطة
                    </Text>
                  </Pressable>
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
  filterTabsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    gap: 6,
  },
  tabPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  tabPillText: {
    fontSize: 11.5,
  },
  scrollBody: {
    paddingHorizontal: spacing.md,
    gap: 10,
    paddingBottom: 16,
  },
  facilityCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    gap: 8,
  },
  facilityTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  facilityName: {
    fontSize: 14,
    fontFamily: fonts.bold,
    textAlign: 'right',
    flex: 1,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.pill,
  },
  typeBadgeText: {
    fontSize: 10.5,
    fontFamily: fonts.bold,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  addressText: {
    fontSize: 11.5,
    fontFamily: fonts.regular,
  },
  hoursText: {
    fontSize: 11,
    fontFamily: fonts.medium,
  },
  specialtiesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  specChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  specChipText: {
    fontSize: 10.5,
    fontFamily: fonts.medium,
  },
  cardActionsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 4,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  actionBtnText: {
    fontSize: 11.5,
    fontFamily: fonts.bold,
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
