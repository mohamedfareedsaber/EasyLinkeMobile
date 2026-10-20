import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fonts, radii, useThemeStore } from '@/core/theme';

export type FilterType = 'all' | 'active' | 'approved' | 'completed';

type RequestsStatsHeaderProps = {
  activeCount: number;
  approvedCount: number;
  searchQuery: string;
  onSearchChange: (text: string) => void;
  selectedFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  countsByFilter: Record<FilterType, number>;
  onNewRequestPress?: () => void;
};

export function RequestsStatsHeader({
  activeCount,
  approvedCount,
  searchQuery,
  onSearchChange,
  selectedFilter,
  onFilterChange,
  countsByFilter,
  onNewRequestPress,
}: RequestsStatsHeaderProps) {
  const { colors, isDark } = useThemeStore();

  const filterTabs: { id: FilterType; label: string }[] = [
    { id: 'all', label: 'الكل' },
    { id: 'active', label: 'نشطة' },
    { id: 'approved', label: 'معتمدة' },
    { id: 'completed', label: 'مكتملة' },
  ];

  return (
    <View style={styles.container}>
      {/* 1. Top Stat Cards (Symmetrical, Clean RTL Alignment) */}
      <View style={styles.statsRow}>
        {/* Card 1: Active Requests */}
        <View
          style={[
            styles.statCard,
            {
              backgroundColor: isDark ? colors.surface : '#FFFFFF',
              borderColor: isDark ? 'rgba(38, 208, 206, 0.22)' : 'rgba(0, 131, 143, 0.14)',
            },
          ]}
        >
          <View style={styles.statTopRow}>
            <View
              style={[
                styles.statIconWrap,
                { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.16)' : '#E0F7FA' },
              ]}
            >
              <Ionicons
                name="document-text-outline"
                size={18}
                color={isDark ? '#26D0CE' : '#00838F'}
              />
            </View>
            <View style={styles.activeDot} />
          </View>
          <Text style={[styles.statNumber, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {activeCount}
          </Text>
          <Text style={[styles.statLabel, { color: isDark ? colors.textMuted : '#5A7382' }]}>
            طلبات جارية ونشطة
          </Text>
        </View>

        {/* Card 2: Approved Authorizations */}
        <View
          style={[
            styles.statCard,
            {
              backgroundColor: isDark ? colors.surface : '#FFFFFF',
              borderColor: isDark ? 'rgba(16, 185, 129, 0.22)' : 'rgba(5, 150, 105, 0.16)',
            },
          ]}
        >
          <View style={styles.statTopRow}>
            <View
              style={[
                styles.statIconWrap,
                { backgroundColor: isDark ? 'rgba(16, 185, 129, 0.16)' : '#ECFDF5' },
              ]}
            >
              <Ionicons
                name="shield-checkmark-outline"
                size={18}
                color={isDark ? '#34D399' : '#059669'}
              />
            </View>
            <View style={[styles.activeDot, { backgroundColor: '#10B981' }]} />
          </View>
          <Text style={[styles.statNumber, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            {approvedCount}
          </Text>
          <Text style={[styles.statLabel, { color: isDark ? colors.textMuted : '#5A7382' }]}>
            موافقات طبية معتمدة
          </Text>
        </View>
      </View>

      {/* 2. New Request Action Trigger */}
      {onNewRequestPress && (
        <Pressable
          style={[
            styles.newRequestBtn,
            {
              backgroundColor: isDark ? '#26D0CE' : '#00838F',
            },
          ]}
          onPress={onNewRequestPress}
        >
          <Ionicons name="add-circle-outline" size={19} color="#FFFFFF" />
          <Text style={styles.newRequestBtnText}>تقديم طلب إحالة أو فحص طبي جديد</Text>
        </Pressable>
      )}

      {/* 3. Modern Search Bar */}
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
          style={styles.searchIcon}
        />
        <TextInput
          style={[
            styles.searchInput,
            {
              color: isDark ? '#FFFFFF' : '#082531',
            },
          ]}
          value={searchQuery}
          onChangeText={onSearchChange}
          placeholder="ابحث باسم الخدمة، رقم الطلب، أو المستشفى..."
          placeholderTextColor={isDark ? '#64748B' : '#94A3B8'}
          returnKeyType="search"
          textAlign="right"
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => onSearchChange('')} hitSlop={8} style={styles.clearBtn}>
            <Ionicons
              name="close-circle"
              size={18}
              color={isDark ? '#94A3B8' : '#64748B'}
            />
          </Pressable>
        )}
      </View>

      {/* 4. Filter Chips Row */}
      <View style={styles.filterRow}>
        {filterTabs.map((tab) => {
          const isSelected = selectedFilter === tab.id;
          const count = countsByFilter[tab.id];

          return (
            <Pressable
              key={tab.id}
              style={[
                styles.filterChip,
                {
                  backgroundColor: isSelected
                    ? isDark
                      ? '#26D0CE'
                      : '#00838F'
                    : isDark
                      ? colors.surface
                      : '#FFFFFF',
                  borderColor: isSelected
                    ? isDark
                      ? '#26D0CE'
                      : '#00838F'
                    : isDark
                      ? colors.border
                      : '#E2E8F0',
                },
              ]}
              onPress={() => onFilterChange(tab.id)}
            >
              <Text
                style={[
                  styles.filterText,
                  {
                    color: isSelected ? '#FFFFFF' : isDark ? '#CBD5E1' : '#475569',
                    fontFamily: isSelected ? fonts.bold : fonts.medium,
                  },
                ]}
              >
                {tab.label}
              </Text>
              <View
                style={[
                  styles.countBadge,
                  {
                    backgroundColor: isSelected
                      ? 'rgba(255, 255, 255, 0.25)'
                      : isDark
                        ? 'rgba(255, 255, 255, 0.08)'
                        : '#F1F5F9',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.countBadgeText,
                    {
                      color: isSelected ? '#FFFFFF' : isDark ? '#94A3B8' : '#64748B',
                    },
                  ]}
                >
                  {count}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    gap: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  statTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#26D0CE',
  },
  statIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontFamily: fonts.extraBold,
    textAlign: 'right',
  },
  statLabel: {
    fontSize: 11.5,
    fontFamily: fonts.medium,
    textAlign: 'right',
  },
  newRequestBtn: {
    height: 46,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#00838F',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  newRequestBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: fonts.bold,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 46,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    fontFamily: fonts.medium,
    paddingVertical: 0,
  },
  clearBtn: {
    padding: 4,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 2,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 12,
    textAlign: 'right',
  },
  countBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: radii.pill,
  },
  countBadgeText: {
    fontSize: 10,
    fontFamily: fonts.bold,
  },
});
