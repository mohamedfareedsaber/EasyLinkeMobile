import { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { fonts, radii, spacing, useThemeStore } from '@/core/theme';
import { BrandLogo } from '@/shared/ui/BrandLogo';
import { CreateMedicalRequestModal } from '../components/CreateMedicalRequestModal';
import {
  type FilterType,
  RequestsStatsHeader,
} from '../components/RequestsStatsHeader';
import { MedicalRequestCard } from '../components/MedicalRequestCard';
import { RequestDetailModal } from '../components/RequestDetailModal';
import type { MedicalRequest } from '../entities/MedicalRequest';
import { useRequestsStore } from '../model/requestsStore';

export function RequestsScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useThemeStore();

  const requests = useRequestsStore((state) => state.requests);
  const fetchRequests = useRequestsStore((state) => state.fetchRequests);

  useEffect(() => {
    void fetchRequests();
  }, [fetchRequests]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('all');
  const [selectedRequest, setSelectedRequest] = useState<MedicalRequest | null>(null);
  const [createModalVisible, setCreateModalVisible] = useState(false);

  // Active requests: in_progress, awaiting_approval, or approved
  const activeCount = useMemo(
    () =>
      requests.filter(
        (r) => r.status === 'in_progress' || r.status === 'awaiting_approval' || r.status === 'approved'
      ).length,
    [requests]
  );

  // Approved authorizations
  const approvedCount = useMemo(
    () =>
      requests.filter(
        (r) => r.status === 'approved' || r.status === 'in_progress'
      ).length,
    [requests]
  );

  const countsByFilter: Record<FilterType, number> = useMemo(() => {
    return {
      all: requests.length,
      active: requests.filter(
        (r) => r.status === 'in_progress' || r.status === 'awaiting_approval'
      ).length,
      approved: requests.filter(
        (r) => r.status === 'approved' || r.status === 'in_progress'
      ).length,
      completed: requests.filter((r) => r.status === 'completed').length,
    };
  }, [requests]);

  // Filtered requests list
  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      // 1. Tab filter
      if (selectedFilter === 'active') {
        if (req.status !== 'in_progress' && req.status !== 'awaiting_approval') {
          return false;
        }
      } else if (selectedFilter === 'approved') {
        if (req.status !== 'approved' && req.status !== 'in_progress') return false;
      } else if (selectedFilter === 'completed') {
        if (req.status !== 'completed') return false;
      }

      // 2. Search query filter
      if (searchQuery.trim().length > 0) {
        const query = searchQuery.trim().toLowerCase();
        const matchesTitle = req.title.toLowerCase().includes(query);
        const matchesId = req.id.toLowerCase().includes(query);
        const matchesCategory = req.category.toLowerCase().includes(query);
        const matchesProvider = req.providerName.toLowerCase().includes(query);
        return matchesTitle || matchesId || matchesCategory || matchesProvider;
      }

      return true;
    });
  }, [requests, searchQuery, selectedFilter]);

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 115 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header Bar: Logo on the Right, Title on its Left (in RTL) */}
        <View style={styles.topBar}>
          <BrandLogo size={46} />
          <View style={styles.titleSection}>
            <Text style={[styles.screenTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
              طلباتي وإحالاتي
            </Text>
            <Text style={[styles.screenSubtitle, { color: isDark ? '#26D0CE' : '#00838F' }]}>
              متابعة الطلبات والموافقات الطبية
            </Text>
          </View>
        </View>

        {/* 1. Header with Stat Cards, New Request CTA, Search, and Filter Chips */}
        <RequestsStatsHeader
          activeCount={activeCount}
          approvedCount={approvedCount}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedFilter={selectedFilter}
          onFilterChange={setSelectedFilter}
          countsByFilter={countsByFilter}
          onNewRequestPress={() => setCreateModalVisible(true)}
        />

        {/* 2. Section Header: Title on Right, List Count on Left */}
        <View style={styles.listHeaderRow}>
          <Text style={[styles.listSectionTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
            قائمة الطلبات والإحالات
          </Text>

          <View
            style={[
              styles.countPill,
              {
                backgroundColor: isDark
                  ? 'rgba(38, 208, 206, 0.15)'
                  : '#E0F7FA',
              },
            ]}
          >
            <Text
              style={[styles.countPillText, { color: isDark ? '#26D0CE' : '#00838F' }]}
            >
              {filteredRequests.length} طلبات
            </Text>
          </View>
        </View>

        {/* 3. Requests Cards List */}
        {filteredRequests.length > 0 ? (
          <View style={styles.cardsList}>
            {filteredRequests.map((request) => (
              <MedicalRequestCard
                key={request.id}
                request={request}
                onPress={() => setSelectedRequest(request)}
              />
            ))}
          </View>
        ) : (
          /* Empty Search / Filter State */
          <View
            style={[
              styles.emptyStateBox,
              {
                backgroundColor: isDark ? colors.surface : '#FFFFFF',
                borderColor: isDark ? colors.border : '#E2E8F0',
              },
            ]}
          >
            <View
              style={[
                styles.emptyIconWrap,
                { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : '#F1F5F9' },
              ]}
            >
              <Ionicons
                name="search-outline"
                size={32}
                color={isDark ? '#94A3B8' : '#64748B'}
              />
            </View>
            <Text style={[styles.emptyTitle, { color: isDark ? '#FFFFFF' : '#082531' }]}>
              لم يتم العثور على طلبات مطابقة
            </Text>
            <Text
              style={[styles.emptySubtitle, { color: isDark ? colors.textMuted : '#64748B' }]}
            >
              جرّب البحث باسم الفحص أو رقم الإحالة، أو قُم بتغيير خيار التصفية
            </Text>
            <Pressable
              style={[
                styles.resetBtn,
                { backgroundColor: isDark ? 'rgba(38, 208, 206, 0.15)' : '#E0F7FA' },
              ]}
              onPress={() => {
                setSearchQuery('');
                setSelectedFilter('all');
              }}
            >
              <Text
                style={[
                  styles.resetBtnText,
                  { color: isDark ? '#26D0CE' : '#00838F' },
                ]}
              >
                إعادة ضبط البحث
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>

      {/* Luxury Detail Modal */}
      <RequestDetailModal
        visible={!!selectedRequest}
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
      />

      {/* Create Medical Request Modal */}
      <CreateMedicalRequestModal
        visible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
  titleSection: {
    alignItems: 'flex-start',
    gap: 2,
  },
  screenTitle: {
    fontSize: 22,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  screenSubtitle: {
    fontSize: 13,
    fontFamily: fonts.medium,
    textAlign: 'right',
  },
  listHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 6,
    paddingBottom: 2,
  },
  listSectionTitle: {
    fontSize: 16.5,
    fontFamily: fonts.bold,
    textAlign: 'right',
  },
  countPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radii.pill,
  },
  countPillText: {
    fontSize: 12,
    fontFamily: fonts.bold,
  },
  cardsList: {
    gap: 12,
  },
  emptyStateBox: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 30,
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  emptyIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 16,
    fontFamily: fonts.bold,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 12.5,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 260,
  },
  resetBtn: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: radii.pill,
    marginTop: 6,
  },
  resetBtnText: {
    fontSize: 13,
    fontFamily: fonts.bold,
  },
});
